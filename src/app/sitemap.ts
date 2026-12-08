import type { MetadataRoute } from 'next';
import { POSTS, postPath, counterpartOf } from '@/content/blog';

const BASE = 'https://www.musicraft.eu';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 1,
      alternates: { languages: { en: `${BASE}/`, cs: `${BASE}/cs` } },
    },
    {
      url: `${BASE}/cs`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 1,
      alternates: { languages: { en: `${BASE}/`, cs: `${BASE}/cs` } },
    },
    ...['pricing', 'how-it-works', 'artists', 'addons', 'support', 'contact', 'apply', 'terms', 'privacy'].map((p) => ({
      url: `${BASE}/musicraft/${p}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: ['terms', 'privacy'].includes(p) ? 0.3 : 0.7,
    })),
  ];

  for (const lang of ['cs', 'en'] as const) {
    const posts = POSTS.filter((p) => p.lang === lang);
    if (!posts.length) continue;
    const index = lang === 'cs' ? '/cs/blog' : '/blog';
    pages.push({ url: `${BASE}${index}`, lastModified: now, changeFrequency: 'weekly', priority: 0.6 });
    for (const post of posts) {
      const other = counterpartOf(post);
      pages.push({
        url: `${BASE}${postPath(post)}`,
        lastModified: new Date(post.updated ?? post.date),
        changeFrequency: 'monthly',
        priority: 0.6,
        ...(other ? { alternates: { languages: { [post.lang]: `${BASE}${postPath(post)}`, [other.lang]: `${BASE}${postPath(other)}` } } } : {}),
      });
    }
  }

  return pages;
}
