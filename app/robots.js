import { SITE_URL } from '../lib/seo';

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // /login and /thank-you are deliberately NOT listed here: they carry
        // a noindex tag, and crawlers can only see that tag if they're
        // allowed to fetch the page.
        disallow: ['/admin', '/api/'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
