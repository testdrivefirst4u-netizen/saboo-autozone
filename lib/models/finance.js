import mongoose from 'mongoose';

const FinanceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
    },
    number: {
      type: Number,
      required: true,
      trim: true,
    },
    outlet: {
      type: String,
    },
    message: {
      type: String,
    },
    model: {
      type: String,
    },
    time: {
      type: String,
    },
    amount: {
      type: Number,
    },
    duration: {
      type: String,
    },
  },
  { timestamps: true } // enables createdAt & updatedAt
);

// Every admin list view sorts by createdAt (newest first); the dashboard
// stats route also range-filters on it.
FinanceSchema.index({ createdAt: -1 });

const FinanceModel =
  mongoose.models.Finance || mongoose.model('Finance', FinanceSchema);

export default FinanceModel;
