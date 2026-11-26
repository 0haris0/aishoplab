import SiteShell from '@/components/SiteShell';
import './globals.css';

const SITE_URL = 'https://aishoplab.com';

export const viewport = {
  themeColor: '#050507',
  width: 'device-width',
  initialScale: 1,
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'AiShopLab — Autonomous Intelligence for Modern Commerce',
    template: '%s | AiShopLab',
  },
  description:
    'AiShopLab architects AI-native operating systems, semantic catalog engines, and real-time profit intelligence for high-growth Shopify brands. Creators of NexGen AI — Store Growth OS.',
  applicationName: 'AiShopLab',
  authors: [{ name: 'AiShopLab OÜ', url: SITE_URL }],
  creator: 'AiShopLab OÜ',
  publisher: 'AiShopLab OÜ',
  category: 'technology',
  manifest: '/manifest.webmanifest',
  keywords: [
    'AiShopLab',
    'NexGen AI',
    'Shopify Store Growth OS',
    'Shopify AI optimization',
    'Generative Engine Optimization',
    'Shopify GEO',
    'llms.txt Shopify',
    'ChatGPT Shopping optimization',
    'Shopify True Profit tracker',
    'Shopify stockout prediction',
    'Shopify multilingual localization',
    'pgvector ecommerce search',
  ],
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'AiShopLab',
    title: 'AiShopLab — Autonomous Intelligence for Modern Commerce',
    description:
      'AI-native operating systems, 36-check GEO catalog optimization, and real-time profit intelligence for high-growth Shopify brands.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 675,
        alt: 'AiShopLab — Autonomous Intelligence for Modern Commerce',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AiShopLab — Autonomous Intelligence for Modern Commerce',
    description:
      'AI-native operating systems, 36-check GEO catalog optimization, and real-time profit intelligence for high-growth Shopify brands.',
    images: ['/og-image.jpg'],
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'AiShopLab OÜ',
      alternateName: 'AiShopLab',
      url: SITE_URL,
      logo: `${SITE_URL}/og-image.jpg`,
      email: 'nexgen@aishoplab.com',
      description:
        'AiShopLab architects AI-native operating systems, semantic catalog engines, and real-time profit intelligence for high-growth Shopify brands.',
      address: [
        {
          '@type': 'PostalAddress',
          streetAddress: 'Paju 1a',
          postalCode: '50603',
          addressLocality: 'Tartu',
          addressCountry: 'EE',
        },
        {
          '@type': 'PostalAddress',
          addressLocality: 'Sarajevo',
          addressCountry: 'BA',
        },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'AiShopLab',
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en-US',
    },
  ],
};

export default function Layout({ children }) {
  return (
    <html lang="en" className="scroll-smooth antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body className="bg-obsidian text-[#FAFAFA] selection:bg-white selection:text-obsidian">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
