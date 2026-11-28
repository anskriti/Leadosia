import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || process.env.NEXT_PUBLIC_SITE_URL || 'https://leadosia.com';
  const now = new Date();

  // Only list live public pages (disabled routes are omitted)
  const publicRoutes = [
    '',
    '/real-estate',
    '/real-estate/properties',
    '/real-estate/buy',
    '/real-estate/sell',
    '/partners',
    '/get-started',
    '/about',
    '/contact',
    '/faqs',
    '/privacy-policy',
    '/terms',
    '/disclaimer',
    '/cookie-policy',
  ];

  return publicRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: 'daily',
    priority: route === '' ? 1.0 : route.startsWith('/real-estate') ? 0.8 : 0.6,
  }));
}
