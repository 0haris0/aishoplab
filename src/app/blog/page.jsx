import Link from 'next/link';
import BlogIndexClient from '@/components/BlogIndexClient';
import { getAllBlogPosts } from '@/data/blogPosts';

const BLOG_URL = 'https://aishoplab.com/blog/';

export const metadata = {
  title: 'Blog — Shopify Profit, GEO & AI Commerce Guides',
  description:
    'Deep-dive NexGen AI feature guides, Shopify app comparisons, and actionable e-commerce & Generative Engine Optimization (GEO) playbooks.',
  alternates: {
    canonical: '/blog/',
  },
  openGraph: {
    type: 'website',
    title: 'Blog — Shopify Profit, GEO & AI Commerce Guides | AiShopLab',
    description:
      'NexGen AI feature tutorials, Shopify profit & SEO app comparisons, and practical GEO playbooks for high-growth Shopify brands.',
    url: BLOG_URL,
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 675,
        alt: 'AiShopLab Blog — Shopify Profit, GEO & AI Commerce Guides',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog — Shopify Profit, GEO & AI Commerce Guides | AiShopLab',
    description:
      'NexGen AI feature guides, Shopify comparisons, and practical GEO playbooks.',
    images: ['/og-image.jpg'],
  },
};

export default function BlogPage() {
  const posts = getAllBlogPosts();

  const blogJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': `${BLOG_URL}#blog`,
        url: BLOG_URL,
        name: 'AiShopLab Blog',
        description:
          'Deep-dive NexGen AI feature guides, Shopify app comparisons, and e-commerce GEO playbooks.',
        publisher: {
          '@id': 'https://aishoplab.com/#organization',
        },
        blogPost: posts.map((post) => ({
          '@type': 'BlogPosting',
          headline: post.title,
          url: `${BLOG_URL}${post.slug}/`,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt || post.publishedAt,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://aishoplab.com/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Blog',
            item: BLOG_URL,
          },
        ],
      },
    ],
  };

  return (
    <main className="bg-obsidian text-[#FAFAFA]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />

      {/* Editorial Hero */}
      <section className="relative bg-obsidian hero-top-light border-b border-white/[0.06]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-16 sm:pt-24 sm:pb-20 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-zinc-300">
              AISHOPLAB EDITORIAL • PROFIT, GEO &amp; SHOPIFY OS
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-display leading-[1.05] text-white">
            Playbooks for Shopify Profit &amp; AI Discovery.
          </h1>

          <p className="mt-5 text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl mx-auto">
            Step-by-step NexGen AI feature tutorials, honest Shopify app
            comparisons, and technical Generative Engine Optimization (GEO)
            guides built for modern commerce teams.
          </p>
        </div>
      </section>

      {/* Filterable Blog Catalog */}
      <BlogIndexClient posts={posts} />

      {/* Product CTA Footer Banner */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-2xl bg-surface border border-white/[0.08] p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
              NEXGEN AI • STORE GROWTH OS
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Turn these playbooks into automated daily execution.
            </h2>
            <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
              Run a 36-check GEO audit, track SKU-level True Profit, and catch
              stockouts 14 days early inside one native Shopify OS.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              href="/nexgen/"
              className="px-6 py-3 rounded-full bg-white text-obsidian text-sm font-medium hover:bg-zinc-200 transition-colors text-center"
            >
              Explore NexGen AI
            </Link>
            <a
              href="https://apps.shopify.com/analytics-app-2"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-transparent text-white border border-white/[0.16] text-sm font-medium hover:bg-white/[0.06] transition-colors text-center"
            >
              Start 14-Day Free Trial
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
