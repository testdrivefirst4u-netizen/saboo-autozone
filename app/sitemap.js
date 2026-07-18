import { getAllVehicles } from '../lib/getVehicle';
import { getAllBlogs } from '../lib/getBlogs';

const BASE_URL = 'https://sabooautozone.com';

// Safety-net refresh — the vehicle/blog API routes call revalidatePath on
// publish/update/delete for instant updates, this just guarantees the
// sitemap never goes stale for longer than an hour even if that's missed.
export const revalidate = 3600;

const staticRoutes = [
  { path: '', changeFrequency: 'daily', priority: 1 },
  { path: '/vehicles', changeFrequency: 'daily', priority: 0.9 },
  { path: '/blogs', changeFrequency: 'daily', priority: 0.7 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/services', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/finance', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/insurance', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/book-a-service', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/outlets', changeFrequency: 'monthly', priority: 0.5 },
  { path: '/showrooms', changeFrequency: 'monthly', priority: 0.5 },
  { path: '/service-outlets', changeFrequency: 'monthly', priority: 0.5 },
  { path: '/awards', changeFrequency: 'yearly', priority: 0.4 },
  { path: '/contact', changeFrequency: 'yearly', priority: 0.5 },
  { path: '/terms-and-conditions', changeFrequency: 'yearly', priority: 0.2 },
];

export default async function sitemap() {
  const [vehicles, blogs] = await Promise.all([getAllVehicles(), getAllBlogs()]);

  const now = new Date();

  const staticEntries = staticRoutes.map((r) => ({
    url: `${BASE_URL}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  const vehicleEntries = vehicles
    .filter((v) => v.slug)
    .map((v) => ({
      url: `${BASE_URL}/${v.slug}`,
      lastModified: v.updatedAt ? new Date(v.updatedAt) : now,
      changeFrequency: 'weekly',
      priority: 0.8,
    }));

  const blogEntries = blogs
    .filter((b) => b.slug)
    .map((b) => ({
      url: `${BASE_URL}/blogs/${b.slug}`,
      lastModified: b.updatedAt ? new Date(b.updatedAt) : now,
      changeFrequency: 'monthly',
      priority: 0.6,
    }));

  return [...staticEntries, ...vehicleEntries, ...blogEntries];
}
