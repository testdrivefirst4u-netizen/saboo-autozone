// Single source of truth for site-wide SEO constants and the per-page
// metadata shape. Every public page builds its metadata through
// buildMetadata() so canonical, Open Graph and Twitter tags always agree
// with each other (previously pages that set only some of these inherited
// the homepage's og:url / twitter:title from the root layout).

export const SITE_URL = 'https://sabooautozone.com';
export const SITE_NAME = 'Saboo AutoZone';
export const DEFAULT_OG_IMAGE = '/img/og-image.jpg';
export const PHONE_E164 = '+919100255555';
export const PHONE_DISPLAY = '+91 91002 55555';
export const EMAIL = 'sales@sabooautozone.com';
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const SOCIAL_LINKS = {
  x: 'https://x.com/sabooautozone1',
  instagram: 'https://www.instagram.com/saboo_autozone/',
  linkedin: 'https://www.linkedin.com/company/sabooautozone',
  youtube: 'https://www.youtube.com/@sabooautozone',
};

// '/about' -> 'https://sabooautozone.com/about'. Leaves absolute URLs alone.
export function absoluteUrl(path = '') {
  if (!path) return SITE_URL;
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
}

/**
 * @param {object} opts
 * @param {string} opts.title
 * @param {string} [opts.description]
 * @param {string|string[]} [opts.keywords]
 * @param {string} opts.path          Site-relative path, '' for the homepage.
 * @param {string} [opts.image]       OG/Twitter image (relative or absolute).
 * @param {string} [opts.imageAlt]
 * @param {'website'|'article'} [opts.type]
 * @param {boolean} [opts.noindex]
 * @param {object} [opts.article]     Extra OG article fields (publishedTime…).
 */
export function buildMetadata({
  title,
  description,
  keywords,
  path = '',
  image,
  imageAlt,
  type = 'website',
  noindex = false,
  article,
}) {
  const url = absoluteUrl(path);
  const isDefaultImage = !image;
  const ogImage = {
    url: absoluteUrl(image || DEFAULT_OG_IMAGE),
    alt: imageAlt || title,
    // Only the default share image has known dimensions — declaring
    // 1200x630 for arbitrary banners/vehicle shots would be a lie.
    ...(isDefaultImage && { width: 1200, height: 630 }),
  };

  return {
    title,
    description,
    ...(keywords && (Array.isArray(keywords) ? keywords.length > 0 : true) && { keywords }),
    alternates: { canonical: url },
    ...(noindex && { robots: { index: false, follow: true } }),
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: 'en_IN',
      type,
      images: [ogImage],
      ...(type === 'article' && article),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage.url],
    },
  };
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

// Pulls the real lat/lng already embedded in an outlet's Google Maps
// iframe URL (params 3d=lat, 2d=lng) instead of hand-transcribing them.
export function extractGeo(embedUrl = '') {
  const lat = embedUrl.match(/!3d(-?\d+\.?\d*)/)?.[1];
  const lng = embedUrl.match(/!2d(-?\d+\.?\d*)/)?.[1];
  if (!lat || !lng) return undefined;
  return { '@type': 'GeoCoordinates', latitude: Number(lat), longitude: Number(lng) };
}
