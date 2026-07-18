import mongoose from 'mongoose';

const InsuranceSchema = new mongoose.Schema(
  {
    model: { type: String, required: true },
    Registration_Number: { type: String, required: true },
    Registration_Year: { type: String, required: true },
    Policy_Number: { type: String, required: true },
    Insurance_Company: { type: String, required: true },
    Insurance_Expiry_Date: { type: Date, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: Number, required: true },
    Claim: { type: Boolean, required: true },
  },
  { timestamps: true }
);

const Insurance =
  mongoose.models.Insurance || mongoose.model('Insurance', InsuranceSchema);

export default Insurance;
