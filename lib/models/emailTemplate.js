import mongoose from 'mongoose';

const EmailTemplateSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    isHtml: { type: Boolean, default: false }, // message is a full standalone HTML email vs plain text
    isDefault: { type: Boolean, default: false }, // seeded starter template vs admin-saved
  },
  { timestamps: true }
);

const EmailTemplate =
  mongoose.models.EmailTemplate ||
  mongoose.model('EmailTemplate', EmailTemplateSchema, 'emailTemplates');
export default EmailTemplate;
