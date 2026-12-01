import type { MetadataRoute } from 'next';

const BASE_URL = process.env.APP_URL || 'https://royalparkspa.example.com';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
