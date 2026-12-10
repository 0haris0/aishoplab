import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  CATEGORY_LABELS,
  getAllBlogPosts,
  getBlogPostBySlug,
  getRelatedBlogPosts,
} from '@/data/blogPosts';

const SITE_URL = 'https://aishoplab.com';

function formatPublishedDate(isoDate) {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export async function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: 'Article Not Found',
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const canonicalPath = `/blog/${post.slug}/`;
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;

  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      url: canonicalUrl,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt || post.publishedAt,
      authors: [post.author],
      images: [
        {
          url: '/og-image.jpg',
          width: 1200,
          height: 675,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: ['/og-image.jpg'],
    },
  };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedBlogPosts(post.slug, 2);
  const articleUrl = `${SITE_URL}/blog/${post.slug}/`;
  const categoryLabel = CATEGORY_LABELS[post.category] || post.category;

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${articleUrl}#article`,
        headline: post.title,
        description: post.description,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt || post.publishedAt,
        author: {
          '@type': 'Organization',
          name: post.author,
          url: SITE_URL,
        },
        publisher: {
          '@id': `${SITE_URL}/#organization`,
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': articleUrl,
        },
        image: `${SITE_URL}/og-image.jpg`,
        articleSection: categoryLabel,
        keywords: post.keywords?.join(', '),
        inLanguage: 'en-US',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Blog',
            item: `${SITE_URL}/blog/`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: post.title,
            item: articleUrl,
          },
        ],
      },
      ...(post.faq?.length
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: post.faq.map((item) => ({
                '@type': 'Question',
                name: item.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: item.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <main className="bg-obsidian text-[#FAFAFA]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article className="relative hero-top-light">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pt-16 sm:pb-24">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-500"
          >
            <Link href="/" className="hover:text-zinc-200 transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/blog/"
              className="hover:text-zinc-200 transition-colors"
            >
              Blog
            </Link>
            <span>/</span>
            <span className="text-zinc-300">{categoryLabel}</span>
          </nav>

          {/* Article Header */}
          <header className="mt-8 pb-10 border-b border-white/[0.08]">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
              <span className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-zinc-200">
                {categoryLabel}
              </span>
              <time dateTime={post.publishedAt}>
                {formatPublishedDate(post.publishedAt)}
              </time>
              <span>•</span>
              <span>{post.readTime}</span>
              <span>•</span>
              <span>{post.author}</span>
            </div>

            <h1 className="mt-6 text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-display leading-[1.1] text-white">
              {post.title}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-zinc-300 leading-relaxed">
              {post.excerpt}
            </p>
          </header>

          {/* Article Body Sections */}
          <div className="mt-10 space-y-12">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-2xl sm:text-[26px] font-semibold tracking-tight text-white">
                  {section.heading}
                </h2>

                {section.paragraphs?.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-[15px] sm:text-base text-zinc-300 leading-7"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.callout && (
                  <div className="my-6 rounded-xl bg-surface border border-white/[0.1] p-5 sm:p-6">
                    <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-emerald-400">
                      {section.callout.title}
                    </div>
                    <p className="mt-2 font-mono text-xs sm:text-sm text-zinc-100 leading-relaxed">
                      {section.callout.text}
                    </p>
                  </div>
                )}

                {section.list && (
                  <ul className="mt-4 space-y-3 rounded-xl bg-surface/70 border border-white/[0.08] p-5 sm:p-6">
                    {section.list.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm sm:text-[15px] text-zinc-300 leading-relaxed"
                      >
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="my-6 overflow-x-auto rounded-xl border border-white/[0.08] bg-surface">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-white/[0.08] bg-white/[0.03]">
                          {section.table.headers.map((header) => (
                            <th
                              key={header}
                              className="px-4 py-3.5 font-mono text-[11px] uppercase tracking-wider text-zinc-300"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.06]">
                        {section.table.rows.map((row, rowIdx) => (
                          <tr key={rowIdx}>
                            {row.map((cell, cellIdx) => (
                              <td
                                key={cellIdx}
                                className={`px-4 py-3.5 align-top leading-relaxed ${
                                  cellIdx === 0
                                    ? 'font-medium text-white'
                                    : 'text-zinc-300'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Visible FAQ Section */}
          {post.faq?.length > 0 && (
            <section className="mt-14 pt-10 border-t border-white/[0.08]">
              <h2 className="text-2xl font-semibold tracking-tight text-white">
                Frequently Asked Questions
              </h2>
              <dl className="mt-6 space-y-4">
                {post.faq.map((item) => (
                  <div
                    key={item.question}
                    className="rounded-xl bg-surface border border-white/[0.08] p-5 sm:p-6"
                  >
                    <dt className="text-base font-medium text-white">
                      {item.question}
                    </dt>
                    <dd className="mt-2 text-sm text-zinc-300 leading-relaxed">
                      {item.answer}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {/* Product CTA Box */}
          <aside className="mt-14 rounded-2xl bg-surface border border-white/[0.1] p-6 sm:p-8">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
              TRY NEXGEN AI ON YOUR SHOPIFY STORE
            </div>
            <h2 className="mt-2 text-xl sm:text-2xl font-semibold text-white">
              Unify True Profit, Stockout Radar &amp; 36-Check GEO in One OS
            </h2>
            <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
              Start with a 14-day Free Trial on the Shopify App Store—run your
              full 36-check AI diagnostic and True Profit snapshot in minutes.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/nexgen/"
                className="px-5 py-2.5 rounded-full bg-white text-obsidian text-sm font-medium hover:bg-zinc-200 transition-colors"
              >
                Explore NexGen AI
              </Link>
              <a
                href="https://apps.shopify.com/analytics-app-2"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-transparent text-white border border-white/[0.16] text-sm font-medium hover:bg-white/[0.06] transition-colors"
              >
                Install on Shopify
              </a>
            </div>
          </aside>

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <section className="mt-14 pt-10 border-t border-white/[0.08]">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-xl font-semibold text-white">
                  Continue Reading
                </h2>
                <Link
                  href="/blog/"
                  className="text-xs font-mono text-zinc-400 hover:text-white transition-colors"
                >
                  All articles →
                </Link>
              </div>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}/`}
                    className="group rounded-xl bg-surface border border-white/[0.08] p-5 hover:border-white/[0.2] transition-colors"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      {CATEGORY_LABELS[related.category] || related.category} •{' '}
                      {related.readTime}
                    </div>
                    <h3 className="mt-2.5 text-base font-semibold text-white group-hover:text-zinc-200 transition-colors leading-snug">
                      {related.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </main>
  );
}
