import { NextResponse } from 'next/server';
import { isAuthenticated } from '../../../../lib/auth';
import { getAllLeadEmails } from '../../../../lib/getLeadEmails';

// GET - admin only: how many unique lead emails a campaign would reach
// right now, without actually creating/sending a campaign.
export async function GET(req) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const emails = await getAllLeadEmails();
    return NextResponse.json({ success: true, count: emails.length });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
