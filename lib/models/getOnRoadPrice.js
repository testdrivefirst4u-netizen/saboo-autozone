import mongoose from 'mongoose';


const Schema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: false,
    },
    number: {
      type: Number,
      required: true,
    },
    vehicle: {
      type: String,
      required: true,
    },
    outlet: {
      type: String,
      required: true,
    },
    enquiry: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const Vehicle = mongoose.models.vehicle || mongoose.model('vehicle', Schema);
export default Vehicle;
