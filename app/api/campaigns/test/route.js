import { NextResponse } from 'next/server';
import { isAuthenticated } from '../../../../lib/auth';
import { sendCampaignBatch } from '../../../../lib/sendCampaignEmail';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// POST - admin only: send the current compose form content to a single
// address so an admin can check real inbox rendering before running the
// actual campaign. Sends immediately (single recipient, no throttling
// concern) and does NOT create an EmailCampaign record — this is a
// preview send, not a real campaign, so it must not show up in history
// or count as reaching a customer.
export async function POST(req) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { email, subject, message, isHtml } = await req.json();

    if (!email?.trim() || !EMAIL_RE.test(email.trim())) {
      return NextResponse.json({ error: 'Enter a valid email address' }, { status: 400 });
    }
    if (!subject?.trim() || !message?.trim()) {
      return NextResponse.json({ error: 'Subject and message are required' }, { status: 400 });
    }

    const { sentCount } = await sendCampaignBatch({
      subject: `[TEST] ${subject.trim()}`,
      message: isHtml ? message : message.trim(),
      isHtml: !!isHtml,
      recipients: [email.trim().toLowerCase()],
    });

    if (sentCount === 0) {
      return NextResponse.json(
        { error: 'Send failed — check SMTP configuration' },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true, sentTo: email.trim() });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
