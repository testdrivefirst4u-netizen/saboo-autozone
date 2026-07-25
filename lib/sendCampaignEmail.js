import { getTransporter } from './sendLeadEmail';

// Deliberately slow — this goes through personal Gmail SMTP, not a
// dedicated marketing/transactional email service. Spacing sends out like
// this reduces (but doesn't eliminate) the risk of Gmail's spam/rate
// limiting kicking in on a 50-300 recipient campaign. For anything larger
// or more frequent than occasional campaigns, a real ESP (Brevo, Mailgun,
// SendGrid) would be a safer choice.
const THROTTLE_MS = 1200;

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function renderCampaignHtml({ subject, message }) {
  return `
    <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;">
      <div style="background:#9E2A31;padding:24px;border-radius:12px 12px 0 0;">
        <p style="color:#fff;margin:0;font-size:12px;letter-spacing:1px;text-transform:uppercase;opacity:0.85;">Saboo AutoZone</p>
        <h2 style="color:#fff;margin:8px 0 0;font-size:20px;">${subject}</h2>
      </div>
      <div style="background:#fff;border:1px solid #eee;border-top:none;border-radius:0 0 12px 12px;padding:24px;color:#111827;font-size:14px;line-height:1.6;white-space:pre-wrap;">
        ${message}
      </div>
      <p style="color:#9ca3af;font-size:11px;margin-top:16px;text-align:center;">
        You're receiving this because you enquired with Saboo AutoZone, an authorised Ashok Leyland dealer in Hyderabad.
      </p>
    </div>
  `;
}

/**
 * Sends one campaign email per recipient, sequentially, with a throttling
 * delay between each. Never throws — per-recipient failures are counted,
 * not fatal to the rest of the batch. Intended to run inside `after()` so
 * it doesn't block the API response for the whole campaign duration.
 *
 * When `isHtml` is true, `message` is a complete standalone HTML email
 * (from a designed template) and is sent as-is — it is NOT wrapped in the
 * plain-text envelope, since it already carries its own header/branding/footer.
 */
export async function sendCampaignBatch({ subject, message, recipients, isHtml, onProgress }) {
  const client = getTransporter();
  if (!client) {
    console.warn('sendCampaignBatch: SMTP not configured — campaign cannot be sent.');
    return { sentCount: 0, failedCount: recipients.length };
  }

  const from = process.env.SMTP_FROM || process.env.SMTP_USER;
  const html = isHtml ? message : renderCampaignHtml({ subject, message });

  let sentCount = 0;
  let failedCount = 0;

  for (const to of recipients) {
    try {
      await client.sendMail({
        from: `"Saboo AutoZone" <${from}>`,
        to,
        subject,
        html,
      });
      sentCount += 1;
    } catch (error) {
      failedCount += 1;
      console.error(`sendCampaignBatch: failed to send to ${to} —`, error.message);
    }

    await onProgress?.({ sentCount, failedCount });
    await wait(THROTTLE_MS);
  }

  return { sentCount, failedCount };
}
