import { ConnectDB } from './config/db';
import Blog from './models/blog';
import { blogsData } from '../app/constants/blogsData';

// Reads blogs from MongoDB (the CMS-managed source of truth). Falls back to
// the static dummy posts if the database is unreachable or hasn't been
// seeded yet — see scripts/seedBlogs.mjs.
export async function getAllBlogs() {
  try {
    await ConnectDB();
    const docs = await Blog.find({ isPublished: true }).sort({ createdAt: -1 }).lean();
    if (docs.length > 0) return JSON.parse(JSON.stringify(docs));
  } catch (error) {
    console.error('getAllBlogs: DB lookup failed, using static fallback —', error.message);
  }

  return blogsData;
}

export async function getBlogBySlug(slug) {
  try {
    await ConnectDB();
    const doc = await Blog.findOne({ slug, isPublished: true }).lean();
    if (doc) return JSON.parse(JSON.stringify(doc));
  } catch (error) {
    console.error('getBlogBySlug: DB lookup failed, using static fallback —', error.message);
  }

  return blogsData.find((b) => b.slug === slug) || null;
}
