import SiteShell from '@/components/SiteShell';
import './globals.css';

export const metadata = {
  title: 'AiShopLab — Autonomous Intelligence for Modern Commerce',
  description:
    'We architect AI-native operating systems, semantic catalog engines, and real-time profit intelligence for high-growth Shopify brands.',
  keywords: [
    'AiShopLab',
    'NexGen AI',
    'Shopify Store Growth OS',
    'Generative Engine Optimization',
    'llms.txt',
    'True Profit Radar',
    'Shopify AI optimization',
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
      </head>
      <body className="bg-obsidian text-[#FAFAFA] selection:bg-white selection:text-obsidian">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
