import { cache } from 'react';
import { ConnectDB } from './config/db';
import Blog from './models/blog';
import { blogsData } from '../app/constants/blogsData';

// Wrapped in React's cache() because generateMetadata() and the page
// component both call these with the same arguments during the same
// render — without it, every blog page view ran the Mongoose query twice.
// cache() only dedupes within a single request; export const revalidate on
// the pages that call these is what avoids re-querying on repeat visits.

// Reads blogs from MongoDB (the CMS-managed source of truth). Falls back to
// the static dummy posts if the database is unreachable or hasn't been
// seeded yet — see scripts/seedBlogs.mjs.
export const getAllBlogs = cache(async () => {
  try {
    await ConnectDB();
    const docs = await Blog.find({ isPublished: true }).sort({ createdAt: -1 }).lean();
    if (docs.length > 0) return JSON.parse(JSON.stringify(docs));
  } catch (error) {
    console.error('getAllBlogs: DB lookup failed, using static fallback —', error.message);
  }

  return blogsData;
});

export const getBlogBySlug = cache(async (slug) => {
  try {
    await ConnectDB();
    const doc = await Blog.findOne({ slug, isPublished: true }).lean();
    if (doc) return JSON.parse(JSON.stringify(doc));
  } catch (error) {
    console.error('getBlogBySlug: DB lookup failed, using static fallback —', error.message);
  }

  return blogsData.find((b) => b.slug === slug) || null;
});
