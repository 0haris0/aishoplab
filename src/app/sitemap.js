import { getAllBlogPosts } from '@/data/blogPosts';

export const dynamic = 'force-static';

const BASE_URL = 'https://aishoplab.com';

export default function sitemap() {
  const posts = getAllBlogPosts();
  const latestBlogDate = posts[0]?.updatedAt || posts[0]?.publishedAt || '2026-12-10';

  const staticRoutes = [
    {
      url: `${BASE_URL}/`,
      lastModified: '2026-12-10',
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/nexgen/`,
      lastModified: '2026-12-10',
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/blog/`,
      lastModified: latestBlogDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/nexgen/policy/`,
      lastModified: '2026-07-03',
      changeFrequency: 'monthly',
      priority: 0.4,
    },
  ];

  const blogRoutes = posts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}/`,
    lastModified: post.updatedAt || post.publishedAt,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...blogRoutes];
}
