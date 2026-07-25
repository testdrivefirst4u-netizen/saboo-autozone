import mongoose from 'mongoose';

// Singleton — a single document controls the homepage promo popup.
const PopupSettingsSchema = new mongoose.Schema(
  {
    isEnabled: { type: Boolean, default: false },
    headline: { type: String, default: 'Drive Home Your Next Ashok Leyland' },
    offerText: {
      type: String,
      default: 'Explore our full commercial vehicle range with special offers.',
    },
    delaySeconds: { type: Number, default: 4 },
  },
  { timestamps: true }
);

const PopupSettings =
  mongoose.models.PopupSettings || mongoose.model('PopupSettings', PopupSettingsSchema, 'popupSettings');
export default PopupSettings;
