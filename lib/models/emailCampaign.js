import mongoose from 'mongoose';

const EmailCampaignSchema = new mongoose.Schema(
  {
    subject: { type: String, required: true },
    message: { type: String, required: true },
    isHtml: { type: Boolean, default: false },
    source: { type: String, enum: ['leads', 'uploaded', 'both'], default: 'leads' },
    // Recipient list frozen at creation time — sending happens in small
    // batches driven by the browser (see /api/campaigns/[id]/send-batch),
    // and this is what lets a batch pick up exactly where the last one
    // left off without re-resolving (and potentially reshuffling) the
    // source lists mid-campaign.
    recipients: { type: [String], default: [] },
    recipientCount: { type: Number, default: 0 },
    sentCount: { type: Number, default: 0 },
    failedCount: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ['sending', 'completed', 'failed', 'cancelled'],
      default: 'sending',
    },
  },
  { timestamps: true }
);

const EmailCampaign =
  mongoose.models.EmailCampaign || mongoose.model('EmailCampaign', EmailCampaignSchema, 'emailCampaigns');
export default EmailCampaign;
