import type { MetadataRoute } from 'next';
import { SPA_SERVICES } from '@/data/services';

const BASE_URL = process.env.APP_URL || 'https://royalparkspa.example.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const serviceEntries: MetadataRoute.Sitemap = SPA_SERVICES.map((service) => ({
    url: `${BASE_URL}/services/${service.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const sectionEntries: MetadataRoute.Sitemap = [
    { path: '/about', priority: 0.7 },
    { path: '/services', priority: 0.9 },
    { path: '/therapists', priority: 0.7 },
    { path: '/gallery', priority: 0.6 },
    { path: '/contact', priority: 0.7 },
    { path: '/faq', priority: 0.6 },
  ].map(({ path, priority }) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency: 'monthly',
    priority,
  }));

  return [
    {
      url: BASE_URL,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...sectionEntries,
    ...serviceEntries,
  ];
}
