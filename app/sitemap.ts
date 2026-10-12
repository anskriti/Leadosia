import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://leadosia.com';
  const now = new Date();

  const publicRoutes = [
    '',
    '/real-estate',
    '/real-estate/properties',
    '/real-estate/projects',
    '/real-estate/buy',
    '/real-estate/sell',
    '/ivf',
    '/ivf/find-provider',
    '/ivf/providers',
    '/process',
    '/partners',
    '/partners/builders',
    '/partners/ivf',
    '/get-started',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms',
    '/disclaimer',
  ];

  return publicRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: 'daily',
    priority: route === '' ? 1.0 : route.startsWith('/real-estate') || route.startsWith('/ivf') ? 0.8 : 0.6,
  }));
}
