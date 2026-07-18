// One-time migration: creates a real User document (role: 'admin') for the
// existing ADMIN_EMAIL/ADMIN_PASSWORD in .env.local, so the main admin shows
// up in /admin/users like any other account instead of only existing as an
// invisible env-var fallback. Safe to re-run — skips if it already exists.
// Usage: node scripts/seedAdmin.mjs
import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const envPath = path.resolve(process.cwd(), '.env.local');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = value;
  }
}

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['admin', 'leads'], default: 'leads' },
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model('User', UserSchema, 'adminUsers');

async function run() {
  const uri = process.env.MONGO_URI;
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!uri) {
    console.error('MONGO_URI is not set in .env.local');
    process.exit(1);
  }
  if (!email || !password) {
    console.error('ADMIN_EMAIL / ADMIN_PASSWORD are not set in .env.local');
    process.exit(1);
  }

  await mongoose.connect(uri);
  console.log('Connected to MongoDB');

  const existing = await User.findOne({ email: email.toLowerCase().trim() });
  if (existing) {
    console.log(`Skipped — a user with email "${email}" already exists (role: ${existing.role}).`);
    await mongoose.disconnect();
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await User.create({
    name: 'Main Admin',
    email: email.toLowerCase().trim(),
    passwordHash,
    role: 'admin',
  });

  console.log(`Seed complete — "${email}" is now a real admin User document.`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
