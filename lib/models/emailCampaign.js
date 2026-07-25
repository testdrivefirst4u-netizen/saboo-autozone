import mongoose from 'mongoose';

const EmailCampaignSchema = new mongoose.Schema(
  {
    subject: { type: String, required: true },
    message: { type: String, required: true },
    isHtml: { type: Boolean, default: false },
    source: { type: String, enum: ['leads', 'uploaded', 'both'], default: 'leads' },
    recipientCount: { type: Number, default: 0 },
    sentCount: { type: Number, default: 0 },
    failedCount: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ['sending', 'completed', 'failed'],
      default: 'sending',
    },
  },
  { timestamps: true }
);

const EmailCampaign =
  mongoose.models.EmailCampaign || mongoose.model('EmailCampaign', EmailCampaignSchema, 'emailCampaigns');
export default EmailCampaign;
