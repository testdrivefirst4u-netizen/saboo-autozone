import mongoose from 'mongoose';

const SubscriberSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    source: { type: String, enum: ['upload', 'manual'], default: 'manual' },
  },
  { timestamps: true }
);

const Subscriber =
  mongoose.models.Subscriber || mongoose.model('Subscriber', SubscriberSchema, 'subscribers');
export default Subscriber;
