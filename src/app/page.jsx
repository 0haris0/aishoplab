import HomeClient from '@/components/HomeClient';

export const metadata = {
  title: 'AiShopLab — Autonomous Intelligence for Modern Commerce',
  description:
    'We architect AI-native operating systems, semantic catalog engines, and real-time profit intelligence for high-growth Shopify brands. Explore NexGen AI — Store Growth OS.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'AiShopLab — Autonomous Intelligence for Modern Commerce',
    description:
      'Replace 5 fragmented Shopify apps with NexGen AI: real-time True Profit Radar, 14-day stockout velocity, and 36-check GEO for Google & ChatGPT Shopping.',
    url: 'https://aishoplab.com/',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 675,
        alt: 'AiShopLab — Autonomous Intelligence for Modern Commerce',
      },
    ],
  },
};

export default function Home() {
  return <HomeClient />;
}
