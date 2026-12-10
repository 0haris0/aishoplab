import NexGenClient from '@/components/NexGenClient';

const NEXGEN_URL = 'https://aishoplab.com/nexgen/';

export const metadata = {
  title: 'NexGen AI — Store Growth OS for Shopify (True Profit, GEO & llms.txt)',
  description:
    'Audit and optimize your Shopify store for Google, ChatGPT Shopping, and Perplexity. Unify True Profit Radar, 14-Day Stockout Radar, 36-Check GEO, llms.txt, Auto-Blog, and Multilingual Localization in one native Shopify OS.',
  keywords: [
    'NexGen AI',
    'Shopify Store Growth OS',
    'Shopify GEO optimization',
    'Shopify llms.txt generator',
    'ChatGPT Shopping Shopify',
    'Shopify True Profit Radar',
    'Shopify stockout radar',
    'Shopify AI product optimizer',
    'Shopify multilingual SEO',
  ],
  alternates: {
    canonical: '/nexgen/',
  },
  openGraph: {
    title: 'NexGen AI — Store Growth OS for Shopify',
    description:
      'Diagnose how ChatGPT, Perplexity, and Google read your Shopify catalog—then execute profit, stockout, and 36-check GEO fixes in one click.',
    url: NEXGEN_URL,
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 675,
        alt: 'NexGen AI — Store Growth OS for Shopify',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NexGen AI — Store Growth OS for Shopify',
    description:
      'True Profit Radar, 14-Day Stockout Protection, and 36-Check GEO & llms.txt optimization in one native Shopify OS.',
    images: ['/og-image.jpg'],
  },
};

const nexgenJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: 'NexGen AI — Store Growth OS',
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'Shopify E-Commerce Optimization & Profit Analytics',
      operatingSystem: 'Web, Shopify Admin',
      url: NEXGEN_URL,
      installUrl: 'https://apps.shopify.com/analytics-app-2',
      softwareVersion: '2.4',
      publisher: {
        '@type': 'Organization',
        name: 'AiShopLab OÜ',
        url: 'https://aishoplab.com',
      },
      description:
        'Unified Shopify Store Growth OS combining real-time True Profit Radar, 14-Day Stockout Radar, 36-Check AI Optimizer & GEO Engine, live /llms.txt generation, Auto-Blog, and Multilingual Localization.',
      featureList: [
        'True Profit Radar (Revenue - COGS - Ad Spend - Fees)',
        '14-Day Stockout Radar & Supplier PO Alerts',
        '36-Check AI Optimizer & Generative Engine Optimization (GEO)',
        'Auto-Generated /llms.txt & Shopify Metafields Sync',
        'SHA-256 Delta-Synced Bulk Catalog Optimization',
        'Profit-Aware AI Copywriter & Auto-Blog',
        'Multilingual Catalog & GEO Localization',
        'PostgreSQL pgvector HNSW Semantic Search API',
      ],
      offers: [
        {
          '@type': 'Offer',
          name: 'Free Trial (14 Days)',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: NEXGEN_URL,
        },
        {
          '@type': 'Offer',
          name: 'Starter',
          price: '19.99',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: NEXGEN_URL,
        },
        {
          '@type': 'Offer',
          name: 'Growth',
          price: '49.99',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: NEXGEN_URL,
        },
        {
          '@type': 'Offer',
          name: 'Scale',
          price: '99.99',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: NEXGEN_URL,
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is NexGen AI Store Growth OS for Shopify?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'NexGen AI is a native Shopify operating system built by AiShopLab that unifies True Profit analytics (Revenue minus COGS, ad spend, and fees), 14-day stockout velocity alerts, and 36-check Generative Engine Optimization (GEO) including live /llms.txt and Shopify Metafields.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does NexGen AI help my Shopify store get found in ChatGPT and Google?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'NexGen AI runs a 36-check GEO audit across your product catalog, upgrades titles, structured descriptions, JSON-LD, and Shopify Metafields, and publishes a live /llms.txt catalog index so ChatGPT Shopping, Perplexity, and Google can accurately cite and recommend your products.',
          },
        },
        {
          '@type': 'Question',
          name: 'How much does NexGen AI cost on Shopify?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'NexGen AI starts with a 14-day Free Trial ($0), followed by Starter at $19.99/mo, Growth at $49.99/mo, and Scale at $99.99/mo, all billed natively through Shopify with no credit card required to start.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is NexGen AI GDPR compliant and secure for Shopify stores?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. NexGen AI uses Shopify OAuth 2.0 least-privilege scopes, App Bridge JWT session authentication, enterprise IP allowlisting, and automated GDPR customer and shop data redaction webhooks operated from European Union infrastructure.',
          },
        },
      ],
    },
  ],
};

export default function NexGenPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(nexgenJsonLd) }}
      />
      <NexGenClient />
    </>
  );
}
