import { NextResponse } from 'next/server';
import { ConnectDB } from '../../../../../lib/config/db';
import EmailCampaign from '../../../../../lib/models/emailCampaign';
import { isAuthenticated } from '../../../../../lib/auth';

// POST - admin only: stops a campaign that's still sending. Anyone who
// already received the email keeps it — there's no way to recall an email
// that SMTP has already delivered — this only prevents any remaining,
// not-yet-sent recipients in the list from being emailed.
export async function POST(req, { params }) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await ConnectDB();
    const { id } = await params;
    const campaign = await EmailCampaign.findById(id);

    if (!campaign) {
      return NextResponse.json({ error: 'Campaign not found' }, { status: 404 });
    }
    if (campaign.status !== 'sending') {
      return NextResponse.json({ error: 'This campaign is not currently sending' }, { status: 400 });
    }

    campaign.status = 'cancelled';
    await campaign.save();

    return NextResponse.json({ success: true, data: campaign });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
