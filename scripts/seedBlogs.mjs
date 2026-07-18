// One-time / re-runnable migration: seeds the static dummy blog posts into
// MongoDB so they show up in the admin panel and can be edited from there.
// Usage: node scripts/seedBlogs.mjs
import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';

// Minimal .env.local loader (no dotenv dependency in this project).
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

const BlogSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true },
    excerpt: String,
    content: String,
    coverImage: String,
    author: { type: String, default: 'Saboo AutoZone' },
    category: { type: String, default: 'General' },
    tags: [String],
    seo: { title: String, description: String, keywords: String },
    isPublished: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Blog = mongoose.models.Blog || mongoose.model('Blog', BlogSchema, 'blogs');

async function run() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error('MONGO_URI is not set in .env.local');
    process.exit(1);
  }

  await mongoose.connect(uri);
  console.log('Connected to MongoDB');

  const { blogsData } = await import('../app/constants/blogsData.js');

  let created = 0;
  let updated = 0;

  for (const post of blogsData) {
    const res = await Blog.updateOne(
      { slug: post.slug },
      { $setOnInsert: post },
      { upsert: true }
    );
    if (res.upsertedCount > 0) created += 1;
    else updated += 1;
  }

  console.log(`Seed complete — ${created} created, ${updated} already existed.`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
