const BASE_URL = 'https://sabooautozone.com';

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/api', '/login', '/thank-you'],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
