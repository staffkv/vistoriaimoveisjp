import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';
import { servicePages } from '@/lib/service-pages';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...Object.values(servicePages).map((service) => ({
      url: `${siteUrl}${service.path}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
