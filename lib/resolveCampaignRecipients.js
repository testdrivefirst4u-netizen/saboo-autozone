import { getAllLeadEmails } from './getLeadEmails';
import { getSubscriberEmails } from './getSubscriberEmails';

/**
 * Resolves the recipient list for a campaign based on the chosen source:
 * - 'leads'    — everyone who submitted a lead form (existing behavior)
 * - 'uploaded' — the manually-managed subscriber list (bulk-uploaded/added)
 * - 'both'     — the two combined and deduplicated
 */
export async function resolveCampaignRecipients(source) {
  if (source === 'uploaded') return getSubscriberEmails();
  if (source === 'both') {
    const [leads, uploaded] = await Promise.all([getAllLeadEmails(), getSubscriberEmails()]);
    return [...new Set([...leads, ...uploaded])];
  }
  return getAllLeadEmails();
}
