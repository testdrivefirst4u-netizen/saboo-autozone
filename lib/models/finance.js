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

const FinanceModel =
  mongoose.models.Finance || mongoose.model('Finance', FinanceSchema);

export default FinanceModel;
