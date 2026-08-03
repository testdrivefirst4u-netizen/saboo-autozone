import { NextResponse } from 'next/server';
import { ConnectDB } from '../../../../../lib/config/db';
import EmailCampaign from '../../../../../lib/models/emailCampaign';
import { processCampaignBatch } from '../../../../../lib/processCampaignBatch';

// A campaign updates its own `updatedAt` every time a batch is sent. If an
// admin's browser tab is actively driving it, that happens roughly every
// ~18-19s. Anything older than this means nothing is currently pushing it
// forward — either the tab was closed, or it stalled for some other reason.
const STALE_AFTER_MS = 90 * 1000;

function isAuthorized(req) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false; // refuse to run wide open if the env var was never set
  const auth = req.headers.get('authorization');
  if (auth === `Bearer ${secret}`) return true;
  const { searchParams } = new URL(req.url);
  return searchParams.get('secret') === secret;
}

// GET/POST - called by an external scheduler (e.g. cron-job.org) every 1-2
// minutes, not by a logged-in admin — auth is a shared secret instead of
// the session cookie. Picks up any campaign that's stalled with no browser
// tab actively driving it and pushes it forward by one batch each, so a
// campaign always finishes even if nobody keeps the Campaigns page open.
async function handle(req) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await ConnectDB();
    const staleBefore = new Date(Date.now() - STALE_AFTER_MS);
    const stalled = await EmailCampaign.find(
      { status: 'sending', updatedAt: { $lt: staleBefore } },
      '_id'
    ).lean();

    const results = [];
    for (const c of stalled) {
      const result = await processCampaignBatch(c._id.toString());
      results.push({
        id: c._id.toString(),
        done: result.done,
        sentCount: result.data?.sentCount,
        recipientCount: result.data?.recipientCount,
      });
    }

    return NextResponse.json({ success: true, resumed: results.length, results });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export const GET = handle;
export const POST = handle;
