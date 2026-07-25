import { NextResponse, after } from 'next/server';
import { ConnectDB } from '../../../lib/config/db';
import EmailCampaign from '../../../lib/models/emailCampaign';
import { isAuthenticated } from '../../../lib/auth';
import { resolveCampaignRecipients } from '../../../lib/resolveCampaignRecipients';
import { sendCampaignBatch } from '../../../lib/sendCampaignEmail';

// GET - admin only: campaign history, most recent first.
export async function GET(req) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await ConnectDB();
    const campaigns = await EmailCampaign.find().sort({ createdAt: -1 }).limit(50);
    return NextResponse.json({ success: true, data: campaigns });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST - admin only: creates the campaign record, responds immediately
// with the recipient count, then sends the actual throttled batch in the
// background via after() — a 50-300 recipient send would otherwise run
// well past a normal request's time limit.
export async function POST(req) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await ConnectDB();
    const { subject, message, isHtml, source } = await req.json();

    if (!subject?.trim() || !message?.trim()) {
      return NextResponse.json({ error: 'Subject and message are required' }, { status: 400 });
    }

    const recipientSource = ['leads', 'uploaded', 'both'].includes(source) ? source : 'leads';
    const recipients = await resolveCampaignRecipients(recipientSource);

    if (recipients.length === 0) {
      return NextResponse.json({ error: 'No emails found to send to' }, { status: 400 });
    }

    const campaign = await EmailCampaign.create({
      subject: subject.trim(),
      message: isHtml ? message : message.trim(),
      isHtml: !!isHtml,
      source: recipientSource,
      recipientCount: recipients.length,
      status: 'sending',
    });

    after(async () => {
      try {
        const { sentCount, failedCount } = await sendCampaignBatch({
          subject: campaign.subject,
          message: campaign.message,
          isHtml: campaign.isHtml,
          recipients,
          onProgress: async ({ sentCount, failedCount }) => {
            await EmailCampaign.findByIdAndUpdate(campaign._id, { sentCount, failedCount });
          },
        });

        await EmailCampaign.findByIdAndUpdate(campaign._id, {
          sentCount,
          failedCount,
          status: sentCount > 0 ? 'completed' : 'failed',
        });
      } catch (error) {
        console.error('Campaign background send failed:', error.message);
        await EmailCampaign.findByIdAndUpdate(campaign._id, { status: 'failed' });
      }
    });

    return NextResponse.json({ success: true, data: campaign }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
