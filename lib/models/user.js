import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    // admin: full access to every admin page.
    // leads: restricted to the lead pages (On Road Price, Service, Insurance, Finance, Contact-Us).
    role: { type: String, enum: ['admin', 'leads'], default: 'leads' },
  },
  { timestamps: true }
);

// Explicit collection name to avoid any collision with other models —
// see the vehicleCatalog/vehicle collision this codebase already hit once.
const User = mongoose.models.User || mongoose.model('User', UserSchema, 'adminUsers');
export default User;
