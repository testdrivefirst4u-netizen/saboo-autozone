import { NextResponse } from 'next/server';
import { isAuthenticated } from '../../../lib/auth';
import { sendLeadNotification } from '../../../lib/sendLeadEmail';

// POST - admin only: sends a sample lead-notification email to whatever
// LEAD_NOTIFICATION_EMAIL is configured, so an admin can see exactly what
// a real lead email looks like without submitting a real form.
export async function POST(req) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const result = await sendLeadNotification({
    leadType: 'Test',
    fields: {
      Name: 'Test Lead',
      Email: 'test@example.com',
      Phone: '9876543210',
      Vehicle: 'Bada Dost i5',
      Outlet: 'Uppal',
      Note: 'This is a test email triggered from the admin dashboard — no real enquiry was submitted.',
    },
  });

  if (!result.sent) {
    return NextResponse.json({ error: result.reason || 'Failed to send test email' }, { status: 500 });
  }

  const to = process.env.LEAD_NOTIFICATION_EMAIL || 'sales@sabooautozone.com';
  return NextResponse.json({ success: true, sentTo: to });
}
