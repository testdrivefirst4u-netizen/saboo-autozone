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

// Every admin list view sorts by createdAt (newest first); the dashboard
// stats route also range-filters on it.
Schema.index({ createdAt: -1 });

const Service = mongoose.models.service || mongoose.model('service', Schema);

export default Service;
