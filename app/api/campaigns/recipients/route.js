import { NextResponse } from 'next/server';
import { isAuthenticated } from '../../../../lib/auth';
import { resolveCampaignRecipients } from '../../../../lib/resolveCampaignRecipients';

// GET - admin only: how many unique emails a campaign would reach for the
// given ?source= (leads | uploaded | both), without creating/sending anything.
export async function GET(req) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const source = searchParams.get('source') || 'leads';
    const emails = await resolveCampaignRecipients(source);
    return NextResponse.json({ success: true, count: emails.length });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
