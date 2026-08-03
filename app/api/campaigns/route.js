import { NextResponse } from 'next/server';
import { ConnectDB } from '../../../lib/config/db';
import EmailCampaign from '../../../lib/models/emailCampaign';
import { isAuthenticated } from '../../../lib/auth';
import { resolveCampaignRecipients } from '../../../lib/resolveCampaignRecipients';

// GET - admin only: campaign history, most recent first.
export async function GET(req) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await ConnectDB();
    const campaigns = await EmailCampaign.find()
      .select('-recipients') // can be thousands of entries long, history doesn't need it
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();
    return NextResponse.json({ success: true, data: campaigns });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST - admin only: creates the campaign record with the recipient list
// frozen at this moment, but does NOT send anything itself. Sending is
// driven by the browser calling /api/campaigns/[id]/send-batch repeatedly
// in small chunks — a single request handling the whole list (even via
// after()) reliably got killed mid-send by the host's serverless function
// time limit once a campaign passed ~40 recipients, leaving it stuck
// showing "sending" forever with no error. Small batches stay comfortably
// under any such limit regardless of total list size.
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
      recipients,
      recipientCount: recipients.length,
      status: 'sending',
    });

    return NextResponse.json({ success: true, data: campaign }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
