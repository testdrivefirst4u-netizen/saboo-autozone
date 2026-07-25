import nodemailer from 'nodemailer';

// Reads SMTP credentials from .env.local — nothing is hardcoded here.
// Required:
//   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD
// Optional:
//   SMTP_FROM               — defaults to SMTP_USER
//   LEAD_NOTIFICATION_EMAIL — defaults to sales@sabooautozone.com
//
// Works with Gmail (host smtp.gmail.com, port 587, an App Password as
// SMTP_PASSWORD — not the regular account password) or any other SMTP
// provider (Zoho Mail, Outlook, the hosting provider's own SMTP, etc).
let transporter;

// Exported so lib/sendCampaignEmail.js can reuse the same SMTP connection
// setup instead of duplicating it.
export function getTransporter() {
  if (transporter) return transporter;

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD } = process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASSWORD) return null;

  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
  });

  return transporter;
}

function renderRows(fields) {
  return Object.entries(fields)
    .filter(([, value]) => value !== undefined && value !== null && value !== '')
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:8px 12px;border-bottom:1px solid #eee;color:#6b7280;font-size:13px;white-space:nowrap;">${label}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #eee;color:#111827;font-size:14px;font-weight:600;">${value}</td>
        </tr>`
    )
    .join('');
}

/**
 * Fire-and-forget lead notification email. Never throws — a missing SMTP
 * config or a delivery failure is logged and swallowed so it can never
 * break the actual lead submission (which is already saved to MongoDB by
 * the time this is called). Returns { sent, reason } so callers that DO
 * want to know the outcome (e.g. the admin "send test email" button) can
 * inspect it without changing this function's fire-and-forget contract for
 * everyone else.
 */
export async function sendLeadNotification({ leadType, fields }) {
  try {
    const client = getTransporter();
    if (!client) {
      const reason = 'SMTP not configured — set SMTP_HOST/SMTP_PORT/SMTP_USER/SMTP_PASSWORD in .env.local';
      console.warn(`sendLeadNotification: ${reason} — skipping email for "${leadType}" lead.`);
      return { sent: false, reason };
    }

    const to = process.env.LEAD_NOTIFICATION_EMAIL || 'sales@sabooautozone.com';
    const from = process.env.SMTP_FROM || process.env.SMTP_USER;

    await client.sendMail({
      from: `"Saboo AutoZone Website" <${from}>`,
      to,
      subject: `New ${leadType} lead — ${fields.Name || fields.name || 'Saboo AutoZone website'}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:520px;margin:0 auto;">
          <div style="background:#9E2A31;padding:20px 24px;border-radius:12px 12px 0 0;">
            <p style="color:#fff;margin:0;font-size:12px;letter-spacing:1px;text-transform:uppercase;opacity:0.85;">Saboo AutoZone</p>
            <h2 style="color:#fff;margin:6px 0 0;font-size:20px;">New ${leadType} Enquiry</h2>
          </div>
          <table style="width:100%;border-collapse:collapse;background:#fff;border:1px solid #eee;border-top:none;border-radius:0 0 12px 12px;overflow:hidden;">
            ${renderRows(fields)}
          </table>
          <p style="color:#9ca3af;font-size:12px;margin-top:12px;">
            This lead is also saved in the admin panel at /admin.
          </p>
        </div>
      `,
    });

    return { sent: true };
  } catch (error) {
    console.error(`sendLeadNotification: failed to send "${leadType}" lead email —`, error.message);
    return { sent: false, reason: error.message };
  }
}
