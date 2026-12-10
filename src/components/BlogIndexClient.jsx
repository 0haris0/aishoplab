'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BLOG_CATEGORIES, CATEGORY_LABELS } from '@/data/blogPosts';

function formatPublishedDate(isoDate) {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export default function BlogIndexClient({ posts }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const visiblePosts =
    activeCategory === 'all'
      ? posts
      : posts.filter((post) => post.category === activeCategory);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      {/* Category Filter Pills */}
      <div
        className="flex flex-wrap items-center gap-2 pb-10 border-b border-white/[0.08]"
        role="tablist"
        aria-label="Filter articles by category"
      >
        {BLOG_CATEGORIES.map((category) => {
          const isActive = activeCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category.id)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors ${
                isActive
                  ? 'bg-white text-obsidian'
                  : 'bg-white/[0.04] text-zinc-400 border border-white/[0.08] hover:text-white hover:bg-white/[0.08]'
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      {/* Article Cards Grid */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visiblePosts.map((post) => (
          <article
            key={post.slug}
            className="group flex flex-col justify-between rounded-2xl bg-surface border border-white/[0.08] p-6 sm:p-7 hover:border-white/[0.2] transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                <span className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-zinc-200">
                  {CATEGORY_LABELS[post.category] || post.category}
                </span>
                <span>{post.readTime}</span>
              </div>

              <h2 className="mt-5 text-xl font-semibold tracking-tight text-white leading-snug group-hover:text-zinc-200 transition-colors">
                <Link href={`/blog/${post.slug}/`}>{post.title}</Link>
              </h2>

              <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-white/[0.06] flex items-center justify-between text-xs">
              <time
                dateTime={post.publishedAt}
                className="font-mono text-zinc-500"
              >
                {formatPublishedDate(post.publishedAt)}
              </time>
              <Link
                href={`/blog/${post.slug}/`}
                className="font-medium text-white hover:text-zinc-300 transition-colors"
              >
                Read article →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
