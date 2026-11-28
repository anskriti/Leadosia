import { MetadataRoute } from 'next';
import { featureFlags } from '@/config/featureFlags';
import { siteConfig } from '@/config/site';

export default function sitemap(): MetadataRoute.Sitemap {
  // Return an empty sitemap while publicLaunch is false to protect pre-launch integrity
  if (!featureFlags.publicLaunch) {
    return [];
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url;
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
