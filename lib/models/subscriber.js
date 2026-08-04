import mongoose from 'mongoose';

const SubscriberSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    source: { type: String, enum: ['upload', 'manual'], default: 'manual' },
  },
  { timestamps: true }
);

// The list view sorts by createdAt (newest first) — this is the one
// collection most likely to grow large via bulk Excel uploads.
SubscriberSchema.index({ createdAt: -1 });

const Subscriber =
  mongoose.models.Subscriber || mongoose.model('Subscriber', SubscriberSchema, 'subscribers');
export default Subscriber;
