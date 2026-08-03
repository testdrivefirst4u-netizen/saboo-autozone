import { ConnectDB } from './config/db';
import EmailCampaign from './models/emailCampaign';
import { sendCampaignBatch } from './sendCampaignEmail';

export const BATCH_SIZE = 15; // ~15 * 1200ms throttle = ~18s per call, safely under any serverless time limit

/**
 * Sends the next chunk of a campaign's frozen recipient list and returns
 * immediately — shared by both the admin-triggered send-batch route (while
 * the Campaigns page is open) and the cron resume route (which picks up
 * anything that stalled because no tab was open to keep driving it).
 */
export async function processCampaignBatch(id) {
  await ConnectDB();
  const campaign = await EmailCampaign.findById(id);

  if (!campaign) {
    return { error: 'Campaign not found', status: 404 };
  }

  if (campaign.status !== 'sending') {
    return { data: campaign, done: true };
  }

  const processed = campaign.sentCount + campaign.failedCount;
  const batch = campaign.recipients.slice(processed, processed + BATCH_SIZE);

  if (batch.length === 0) {
    campaign.status = campaign.sentCount > 0 ? 'completed' : 'failed';
    await campaign.save();
    return { data: campaign, done: true };
  }

  const { sentCount: batchSent, failedCount: batchFailed } = await sendCampaignBatch({
    subject: campaign.subject,
    message: campaign.message,
    isHtml: campaign.isHtml,
    recipients: batch,
  });

  // Re-fetch in case the campaign was cancelled by another request while this batch was sending.
  const fresh = await EmailCampaign.findById(id);
  if (fresh.status !== 'sending') {
    return { data: fresh, done: true };
  }

  fresh.sentCount += batchSent;
  fresh.failedCount += batchFailed;

  const nowProcessed = fresh.sentCount + fresh.failedCount;
  const isDone = nowProcessed >= fresh.recipients.length;
  if (isDone) {
    fresh.status = fresh.sentCount > 0 ? 'completed' : 'failed';
  }
  await fresh.save();

  return { data: fresh, done: isDone };
}
