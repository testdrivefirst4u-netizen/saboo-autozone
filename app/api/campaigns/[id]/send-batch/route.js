import { NextResponse } from 'next/server';
import { isAuthenticated } from '../../../../../lib/auth';
import { processCampaignBatch } from '../../../../../lib/processCampaignBatch';

// POST - admin only: sends the next chunk of a campaign's frozen recipient
// list and returns immediately. The browser calls this repeatedly (see the
// Campaigns page) until the campaign is done or cancelled — no single
// request ever has to carry the whole list, which is what let large
// campaigns get killed mid-send before finishing.
export async function POST(req, { params }) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await params;
    const result = await processCampaignBatch(id);

    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: result.status || 500 });
    }

    return NextResponse.json({ success: true, data: result.data, done: result.done });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
