import { MetadataRoute } from 'next';
import allSchemesData from '@/data/all-schemes.json';
import { Scheme } from '@/types/scheme';

const schemes = allSchemesData as unknown as Scheme[];
const BASE_URL = 'https://yourdomain.com'; // Jab live domain ho, tab yahan change kar dena

export default function sitemap(): MetadataRoute.Sitemap {
  // 1. Static Pages
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
  ];

  // 2. All Scheme Dynamic Pages
  const schemeRoutes: MetadataRoute.Sitemap = schemes.map((scheme) => ({
    url: `${BASE_URL}/scheme/${scheme.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...schemeRoutes];
}