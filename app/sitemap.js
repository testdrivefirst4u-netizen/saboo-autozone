import { getAllVehicles } from '../lib/getVehicle';
import { getAllBlogs } from '../lib/getBlogs';
import { SITE_URL } from '../lib/seo';

// Safety-net refresh — the vehicle/blog API routes call revalidatePath on
// publish/update/delete for instant updates, this just guarantees the
// sitemap never goes stale for longer than an hour even if that's missed.
export const revalidate = 3600;

const staticRoutes = [
  { path: '', changeFrequency: 'daily', priority: 1 },
  { path: '/vehicles', changeFrequency: 'daily', priority: 0.9 },
  { path: '/compare', changeFrequency: 'weekly', priority: 0.6 },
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

// Only emit <lastmod> when we actually know it. Stamping every URL with
// "now" on each regeneration teaches crawlers to ignore the field.
function withLastModified(entry, dateValue) {
  const date = dateValue ? new Date(dateValue) : null;
  return date && !Number.isNaN(date.getTime()) ? { ...entry, lastModified: date } : entry;
}

export default async function sitemap() {
  const [vehicles, blogs] = await Promise.all([getAllVehicles(), getAllBlogs()]);

  const staticEntries = staticRoutes.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  const vehicleEntries = vehicles
    .filter((v) => v.slug)
    .map((v) =>
      withLastModified(
        { url: `${SITE_URL}/${v.slug}`, changeFrequency: 'weekly', priority: 0.8 },
        v.updatedAt
      )
    );

  const blogEntries = blogs
    .filter((b) => b.slug)
    .map((b) =>
      withLastModified(
        { url: `${SITE_URL}/blogs/${b.slug}`, changeFrequency: 'monthly', priority: 0.6 },
        b.updatedAt || b.createdAt
      )
    );

  return [...staticEntries, ...vehicleEntries, ...blogEntries];
}
