/**
 * Structured blog catalog for AiShopLab (/blog/).
 *
 * Each post maps to one of the three editorial pillars:
 * - 'feature-guides' : Deep-dive tutorials on individual NexGen AI modules
 * - 'comparisons'    : Side-by-side evaluations of NexGen AI vs alternative Shopify apps
 * - 'ecommerce-geo'  : Actionable Shopify growth, profit, and GEO playbooks
 *
 * Note on dates: Keep publishedAt / updatedAt in ISO YYYY-MM-DD format.
 * Note on syndication: Always publish here first and wait for Google indexing
 * before cross-posting to Medium/Dev.to with a canonical URL pointing to
 * https://aishoplab.com/blog/<slug>/.
 */

export const BLOG_CATEGORIES = [
  { id: 'all', label: 'All Articles' },
  { id: 'feature-guides', label: 'Feature Guides' },
  { id: 'comparisons', label: 'Comparisons' },
  { id: 'ecommerce-geo', label: 'E-Commerce & GEO' },
];

export const CATEGORY_LABELS = {
  'feature-guides': 'Feature Guide',
  comparisons: 'Comparison',
  'ecommerce-geo': 'E-Commerce & GEO',
};

export const blogPosts = [
  {
    slug: 'shopify-true-profit-radar-guide',
    category: 'feature-guides',
    title:
      'True Profit Radar for Shopify: How to Track Real Net Margin in Real Time',
    description:
      'Learn how to configure True Profit Radar in NexGen AI to calculate real Shopify net margin (Revenue minus COGS, ad spend, shipping, and fees) in real time.',
    excerpt:
      'Shopify gross sales hide silent margin leaks from ad spend, payment fees, shipping, and returns. Here is how to set up SKU-level True Profit tracking inside NexGen AI.',
    publishedAt: '2026-12-09',
    updatedAt: '2026-12-09',
    readTime: '7 min read',
    author: 'AiShopLab Engineering',
    keywords: [
      'Shopify True Profit',
      'Shopify net margin calculator',
      'NexGen AI True Profit Radar',
      'Shopify COGS tracking',
      'Shopify profit analytics',
    ],
    sections: [
      {
        heading: 'Why Shopify Gross Sales Mislead Growing Brands',
        paragraphs: [
          'The default Shopify Analytics overview celebrates top-line revenue, order volume, and average order value. For a store doing $40,000 a month in gross sales, that headline metric often masks whether the business actually kept money after paying for inventory, Meta and Google ads, payment processing, fulfillment, and refunds.',
          'Many merchants only discover that a hero product is losing money when their accountant closes the books weeks later. By that point, automated ad sets have already spent thousands of dollars scaling a negative-margin SKU.',
          'True Profit Radar inside NexGen AI solves this by computing real-time contribution profit at both the store and SKU level using database-level aggregations across your live Shopify orders, cost of goods sold (COGS), ad spend, shipping rates, and payment fees.',
        ],
        callout: {
          title: 'The True Profit Formula Used by NexGen AI',
          text: 'True Net Profit = Net Revenue (Gross Sales - Discounts - Refunds) - COGS - Ad Spend - Payment Processing Fees - Shipping & Fulfillment Costs.',
        },
      },
      {
        heading: 'Step-by-Step: How to Set Up True Profit Radar in NexGen AI',
        paragraphs: [
          'You can configure True Profit Radar in under ten minutes without editing your Shopify theme or adding client-side tracking scripts that slow down checkout.',
        ],
        list: [
          'Step 1 — Install NexGen AI and complete OAuth sync: Once installed from the Shopify App Store, NexGen AI imports your product catalog, historical orders, and Shopify cost-per-item fields through least-privilege GraphQL scopes.',
          'Step 2 — Verify SKU COGS and landed costs: Open True Profit Radar -> Cost Settings. Any product that already has a Cost per item value in Shopify is mapped automatically. For SKUs missing unit cost, enter landed cost (manufacturing plus inbound freight and duties) directly or via bulk CSV.',
          'Step 3 — Configure shipping and payment fee rules: Add your flat or weight-tiered fulfillment cost per order alongside your Shopify Payments or third-party gateway fee (for example, 2.9% + $0.30 for standard card processing, plus any cross-border fees).',
          'Step 4 — Connect ad spend and daily Morning Briefing: Input or sync daily ad spend across Meta, Google Ads, and TikTok so blended MER (Marketing Efficiency Ratio) and net contribution profit update continuously.',
          'Step 5 — Review the Cockpit Issue Center: Every morning, NexGen AI flags SKUs whose net margin dropped below your threshold alongside 1-click actions to pause unprofitable promotions or adjust catalog pricing.',
        ],
      },
      {
        heading: 'How to Spot Hidden Margin Leaks at the SKU Level',
        paragraphs: [
          'Store-wide blended ROAS can look healthy at 3.2x while three individual variants quietly burn cash. When you inspect the SKU breakdown in True Profit Radar, look for three patterns:',
        ],
        table: {
          headers: ['Signal in True Profit Radar', 'Root Cause', 'Recommended Action'],
          rows: [
            [
              'High gross revenue, net margin < 8%',
              'Heavy discount stacking + high return rate on specific sizes or bundles',
              'Exclude low-margin variants from site-wide promo codes and tighten bundle pricing',
            ],
            [
              'Positive ROAS, negative contribution profit',
              'Shipping surcharge or heavy dimensional weight on low-AOV orders',
              'Raise free-shipping threshold above break-even AOV or bundle accessories',
            ],
            [
              'High margin (> 45%), low stock days left',
              'Fast-selling profitable SKU approaching 14-day stockout window',
              'Trigger supplier PO from Stockout Radar and throttle cold ad spend until restock',
            ],
          ],
        },
      },
      {
        heading: 'Connecting Profit Intelligence to AI Catalog Optimization',
        paragraphs: [
          'Most Shopify apps keep analytics and SEO completely separate. An SEO tool does not know which products earn 52% net margin versus 6% net margin, so it optimizes everything blindly.',
          'Because NexGen AI shares one unified data model between True Profit Radar, 14-Day Stockout Radar, and the 36-Check GEO Optimizer, you can prioritize AI title, description, and /llms.txt updates on high-margin, well-stocked products first—sending Google and ChatGPT Shopping traffic toward the SKUs that actually grow your bottom line.',
        ],
      },
    ],
    faq: [
      {
        question: 'Does True Profit Radar slow down my Shopify storefront?',
        answer:
          'No. True Profit Radar runs server-side using Shopify GraphQL order and catalog webhooks plus database-level aggregations. It injects zero blocking JavaScript into your storefront theme.',
      },
      {
        question: 'What if some of my Shopify products do not have Cost per item filled in?',
        answer:
          'NexGen AI automatically highlights SKUs with missing COGS inside the Cockpit Issue Center and lets you set either exact per-SKU costs or a default margin fallback until exact supplier invoices are entered.',
      },
      {
        question: 'Which NexGen AI plan includes True Profit Radar?',
        answer:
          'You get a True Profit Radar snapshot during the 14-day Free Trial ($0), and full continuous True Profit Radar plus the daily Morning Briefing starting on the Starter plan ($19.99/month).',
      },
    ],
  },
  {
    slug: 'nexgen-ai-vs-triple-whale-shopify',
    category: 'comparisons',
    title:
      'NexGen AI vs Triple Whale: Shopify Profit & Growth OS Comparison (2026)',
    description:
      'An objective comparison of NexGen AI and Triple Whale for Shopify merchants: pricing, True Profit analytics, stockout forecasting, and AI/GEO catalog optimization.',
    excerpt:
      'Comparing NexGen AI and Triple Whale across pricing, net profit tracking, inventory stockout protection, and AI discovery (GEO & /llms.txt) for Shopify stores.',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    readTime: '8 min read',
    author: 'AiShopLab Team',
    keywords: [
      'NexGen AI vs Triple Whale',
      'Triple Whale alternative Shopify',
      'Shopify profit tracker comparison',
      'Shopify GEO optimization app',
      'Store Growth OS Shopify',
    ],
    sections: [
      {
        heading: 'Two Different Philosophies for Growing a Shopify Store',
        paragraphs: [
          'Shopify merchants looking to move beyond native Shopify reports often evaluate dedicated analytics platforms like Triple Whale. Triple Whale built its reputation around multi-touch paid ad attribution, pixel tracking, and executive creative dashboards for high-spend DTC brands.',
          'NexGen AI takes a broader Store Growth OS approach: instead of focusing solely on paid ad attribution, it unifies real-time True Profit Radar, 14-Day Stockout Radar, and a 36-Check AI & GEO (Generative Engine Optimization) engine that improves how Google, ChatGPT Shopping, and Perplexity discover and recommend your catalog.',
          'Because the two tools overlap on profit visibility while diverging on attribution depth versus organic AI discovery and inventory execution, choosing the right one depends on where your store currently loses or leaves money on the table.',
        ],
      },
      {
        heading: 'Side-by-Side Feature & Pricing Comparison',
        paragraphs: [
          'The table below compares core capabilities for a typical growing Shopify brand evaluating both platforms in 2026.',
        ],
        table: {
          headers: ['Capability', 'NexGen AI (Store Growth OS)', 'Triple Whale'],
          rows: [
            [
              'Starting price',
              '14-day Free Trial, then $19.99 / $49.99 / $99.99 per month',
              'Higher tiered pricing scaled by annual GMV (typically $129+/mo+)',
            ],
            [
              'True Net Profit tracking',
              'Built-in True Profit Radar (Revenue - COGS - Ad Spend - Fees)',
              'Built-in Net Profit & pixel-backed P&L dashboards',
            ],
            [
              '14-Day Stockout Radar',
              'Native weighted SKU velocity alerts & supplier PO triggers',
              'Basic inventory metrics; not a dedicated 14-day PO workflow',
            ],
            [
              'GEO & ChatGPT Shopping optimization',
              '36-check AI Optimizer, Shopify Metafields sync & live /llms.txt',
              'Not included (focused on paid acquisition analytics)',
            ],
            [
              'Multilingual catalog localization',
              'Included on Scale plan ($99.99/mo) across 30+ languages',
              'Not included',
            ],
            [
              'Multi-touch pixel attribution',
              'Focused on blended MER & SKU contribution profit',
              'Deep first-party pixel & multi-channel creative attribution',
            ],
          ],
        },
      },
      {
        heading: 'Where NexGen AI Stands Out',
        paragraphs: [
          'First, consolidated stack economics: many Shopify merchants end up paying separately for a profit tracker ($30-$100/mo), an inventory forecasting tool ($50-$150/mo), an SEO/GEO optimizer ($30-$80/mo), and a translation app ($30-$90/mo). NexGen AI replaces five fragmented tools inside one native Shopify Admin interface starting at $19.99/month.',
          'Second, actionable catalog execution: rather than showing passive charts, NexGen AI pairs analytics with 1-click fixes—publishing structured JSON-LD, /llms.txt catalog indexes, profit-aware buying guides via Auto-Blog, and SHA-256 delta-synced updates across your products.',
          'Third, predictable Shopify-billed pricing: small and mid-sized Shopify brands get enterprise-grade PostgreSQL aggregations, stockout velocity math, and AI search optimization without GMV-based price shocks.',
        ],
      },
      {
        heading: 'When Triple Whale Is the Better Fit—and When to Choose NexGen AI',
        paragraphs: [
          'Choose Triple Whale if your store spends $50,000+ per month across Meta, TikTok, YouTube, and AppLovin and your primary bottleneck is granular creative-level multi-touch attribution with a dedicated media buying team.',
          'Choose NexGen AI if you want real-time True Profit visibility, 14-day stockout protection, and automated 36-check GEO + /llms.txt optimization so your store wins both paid efficiency and organic discovery across Google and AI shopping assistants—without paying for five separate subscriptions.',
        ],
      },
    ],
    faq: [
      {
        question: 'Can I use NexGen AI alongside existing ad platform pixels?',
        answer:
          'Yes. NexGen AI uses native Shopify Admin APIs and server-side aggregations without adding competing storefront pixels, so it works cleanly alongside Meta CAPI, Google Ads, or any attribution tool.',
      },
      {
        question: 'Does NexGen AI replace separate Shopify SEO and profit apps?',
        answer:
          'For most stores, yes. NexGen AI combines True Profit Radar, 14-Day Stockout Radar, 36-Check AI & GEO Optimization, live /llms.txt, Auto-Blog, and Multilingual Localization in one native app.',
      },
      {
        question: 'How long does it take to migrate or start testing NexGen AI?',
        answer:
          'Installation takes under two minutes via Shopify OAuth, and the 14-day Free Trial runs a full 36-check AI diagnostic and True Profit snapshot immediately with no credit card required.',
      },
    ],
  },
  {
    slug: 'shopify-geo-chatgpt-shopping-checklist',
    category: 'ecommerce-geo',
    title:
      'Shopify GEO Checklist: How to Get Your Products Recommended in ChatGPT Shopping & Perplexity',
    description:
      'A practical Generative Engine Optimization (GEO) checklist for Shopify stores: structured Product JSON-LD, /llms.txt, metafields, and AI-readable product specs.',
    excerpt:
      'Search is shifting from ten blue links to AI shopping recommendations. Use this technical GEO checklist to make your Shopify catalog legible to ChatGPT, Perplexity, and Google AI.',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
    readTime: '8 min read',
    author: 'AiShopLab Research',
    keywords: [
      'Shopify GEO checklist',
      'Generative Engine Optimization Shopify',
      'ChatGPT Shopping Shopify',
      'Shopify llms.txt',
      'Perplexity shopping optimization',
    ],
    sections: [
      {
        heading: 'What Is Generative Engine Optimization (GEO) for Shopify?',
        paragraphs: [
          'Traditional Shopify SEO optimizes pages to rank for short keyword phrases in Google search results. Generative Engine Optimization (GEO) optimizes your product catalog so large language models and AI shopping engines—such as ChatGPT Shopping, Perplexity, and Google AI Overviews—can verify what you sell, who it is for, whether it is in stock, and why it should be recommended.',
          'When a shopper asks an AI assistant "What is the best waterproof trail running shoe under $160 for wide feet?", the model does not guess from vague marketing slogans. It retrieves structured attributes: materials, weight, sizing fit, price, availability, warranty, and verified customer use cases.',
          'If your Shopify product titles are cute brand-only names and your specs live inside unindexed images or flattened PDF charts, AI engines skip your store and recommend a competitor whose data is machine-readable.',
        ],
      },
      {
        heading: 'The 6-Part Shopify GEO Technical Checklist',
        paragraphs: [
          'Audit your top 20% revenue-generating SKUs against these six fundamentals before scaling across your full catalog:',
        ],
        list: [
          '1. Explicit, disambiguated product titles: Include brand, product type, primary material or key spec, and target use case (not just internal collection names).',
          '2. Structured attribute blocks and Shopify Metafields: Store dimensions, fabric composition, compatibility, care instructions, and SKU specs in clean Shopify Metafields and HTML tables—never trapped inside JPG banners.',
          '3. Complete Product & Offer JSON-LD schema: Ensure every product page outputs valid schema.org Product markup with SKU, GTIN/MPN (when available), price, priceCurrency, availability, and shippingDetails.',
          '4. Live /llms.txt catalog index: Publish a clean, machine-readable /llms.txt endpoint summarizing your brand positioning, top collections, high-margin hero SKUs, policies, and canonical URLs for AI crawlers like OAI-SearchBot and PerplexityBot.',
          '5. Crawler access in robots.txt: Verify that OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, and Google-Extended are not accidentally blocked by legacy rules.',
          '6. Intent-rich FAQ and buying-guide content: Pair product pages with comparison and use-case guides that directly answer buyer constraints (sizing, durability, compatibility, and care).',
        ],
      },
      {
        heading: 'Common Shopify GEO Mistakes vs. Fixes',
        paragraphs: [
          'Across Shopify audits run in NexGen AI, the same five issues account for the majority of missed AI citations:',
        ],
        table: {
          headers: ['Common Shopify Issue', 'Why AI Engines Skip It', 'GEO Fix'],
          rows: [
            [
              'Specs embedded inside product gallery images',
              'AI shopping crawlers prioritize structured DOM text and JSON-LD over OCR on every gallery photo',
              'Move sizing, materials, and technical specs into structured metafields and HTML tables',
            ],
            [
              'Thin 1-sentence vendor descriptions',
              'Zero differentiation or use-case context for conversational queries',
              'Add clear "Best for", materials, dimensions, and comparison bullets',
            ],
            [
              'Missing /llms.txt or stale sitemap URLs',
              'Crawlers waste budget on low-value filter URLs or miss flagship products',
              'Serve an up-to-date /llms.txt index and clean canonical sitemap.xml',
            ],
            [
              'Out-of-stock variants showing stale schema',
              'AI assistants penalize or drop merchants with inaccurate availability signals',
              'Sync live inventory state into Offer availability and throttle promotion on low-stock SKUs',
            ],
          ],
        },
      },
      {
        heading: 'Automating All 36 GEO Checks with NexGen AI',
        paragraphs: [
          'Manually rewriting titles, metafields, JSON-LD, and /llms.txt across hundreds of SKUs takes weeks of agency work and breaks whenever inventory or pricing shifts.',
          'NexGen AI runs a 36-check GEO audit across your entire Shopify catalog, tracks changes with SHA-256 delta sync so only modified products are re-processed, lets you review diffs before publishing, and keeps your Shopify Metafields and /llms.txt synchronized automatically.',
        ],
      },
    ],
    faq: [
      {
        question: 'Does GEO replace traditional Shopify SEO?',
        answer:
          'No—GEO builds on strong technical SEO. Clean canonical URLs, fast pages, structured JSON-LD, and clear product copy improve both Google organic rankings and AI citation rates.',
      },
      {
        question: 'What is /llms.txt on a Shopify store?',
        answer:
          'llms.txt is a lightweight Markdown index at the root of your domain that gives AI assistants and crawlers a structured map of your brand, key products, policies, and canonical links.',
      },
      {
        question: 'How fast can NexGen AI audit my Shopify catalog for GEO readiness?',
        answer:
          'You can run an initial diagnostic directly from the NexGen AI page or install the 14-day Free Trial to inspect all 36 GEO checks across your live Shopify products in minutes.',
      },
    ],
  },
];

export function getAllBlogPosts() {
  return [...blogPosts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getBlogPostBySlug(slug) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedBlogPosts(currentSlug, limit = 2) {
  return getAllBlogPosts()
    .filter((post) => post.slug !== currentSlug)
    .slice(0, limit);
}
