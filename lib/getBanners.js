import { ConnectDB } from './config/db';
import Banner from './models/banner';

// Shown when the database is unreachable or no banners have been added yet
// — keeps the homepage hero from ever rendering blank.
const FALLBACK_BANNERS = [
  {
    _id: 'fallback',
    title: 'Default',
    desktopImage: '/img/banner1.webp',
    mobileImage: '/img/banner1.webp',
    link: '',
  },
];

export async function getAllBanners() {
  try {
    await ConnectDB();
    const docs = await Banner.find({ isPublished: true }).sort({ order: 1, createdAt: 1 }).lean();
    if (docs.length > 0) return JSON.parse(JSON.stringify(docs));
  } catch (error) {
    console.error('getAllBanners: DB lookup failed, using static fallback —', error.message);
  }

  return FALLBACK_BANNERS;
}
