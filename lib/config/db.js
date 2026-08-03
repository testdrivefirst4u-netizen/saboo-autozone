import mongoose from 'mongoose';

// This runs on nearly every request (every API route, every data-fetching
// page). On a warm serverless instance the connection is already open, so
// this resolves instantly with zero I/O — no logging on that path, since
// it would otherwise fire on effectively every request in production.
export const ConnectDB = async () => {
  if (mongoose.connections[0].readyState) {
    return;
  }
  try {
    await mongoose.connect(process.env.MONGO_URI);
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err);
    throw new Error('Database connection failed');
  }
};
