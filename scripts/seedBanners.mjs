// One-time / re-runnable migration: seeds a few starter homepage banners
// (reusing existing hero images already in public/img) so the carousel has
// something to show before real banners are uploaded from the admin panel.
// Usage: node scripts/seedBanners.mjs
import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';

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

const BannerSchema = new mongoose.Schema(
  {
    title: String,
    desktopImage: { type: String, required: true },
    mobileImage: String,
    link: String,
    order: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Banner = mongoose.models.Banner || mongoose.model('Banner', BannerSchema, 'banners');

const starterBanners = [
  {
    title: 'Homepage Hero — Slide 1',
    desktopImage: '/img/banner1.webp',
    mobileImage: '/img/banner1.webp',
    link: '/vehicles',
    order: 0,
    isPublished: true,
  },
  {
    title: 'Homepage Hero — Slide 2',
    desktopImage: '/img/banner2.webp',
    mobileImage: '/img/banner2.webp',
    link: '/vehicles',
    order: 1,
    isPublished: true,
  },
  {
    title: 'Homepage Hero — Slide 3',
    desktopImage: '/img/banner3.webp',
    mobileImage: '/img/banner3.webp',
    link: '',
    order: 2,
    isPublished: true,
  },
];

async function run() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error('MONGO_URI is not set in .env.local');
    process.exit(1);
  }

  await mongoose.connect(uri);
  console.log('Connected to MongoDB');

  const existing = await Banner.countDocuments();
  if (existing > 0) {
    console.log(`Skipped — ${existing} banner(s) already exist. Manage them from /admin/banners.`);
    await mongoose.disconnect();
    return;
  }

  await Banner.insertMany(starterBanners);
  console.log(`Seed complete — ${starterBanners.length} starter banners created.`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
