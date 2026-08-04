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
  },
  { timestamps: true }
);

// Every admin list view sorts by createdAt (newest first); the dashboard
// stats route also range-filters on it.
Schema.index({ createdAt: -1 });

const Home = mongoose.models.home || mongoose.model('home', Schema);
export default Home;
