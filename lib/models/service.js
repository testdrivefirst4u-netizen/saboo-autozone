import mongoose from 'mongoose';

const Schema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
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
    pick_up: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }  
);

const Service = mongoose.models.service || mongoose.model('service', Schema);

export default Service;
