import Link from 'next/link';

export const metadata = {
  title: 'Page Not Found',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="relative bg-obsidian hero-top-light min-h-[75vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-24">
      <div className="max-w-xl w-full text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[11px] tracking-[0.14em] uppercase text-zinc-400">
          HTTP 404 • NOT FOUND
        </div>
        <h1 className="mt-6 text-4xl sm:text-5xl font-semibold tracking-display text-white">
          Page not found
        </h1>
        <p className="mt-4 text-base text-zinc-400 leading-relaxed">
          Sorry, we could not find the page you are looking for. It may have
          been moved or removed as part of our platform update.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-white text-obsidian text-sm font-medium hover:bg-zinc-200 transition-colors"
          >
            Go to Home
          </Link>
          <Link
            href="/nexgen/"
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-transparent text-white border border-white/[0.16] text-sm font-medium hover:bg-white/[0.06] transition-colors"
          >
            Explore NexGen AI
          </Link>
          <Link
            href="/blog/"
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-transparent text-zinc-300 border border-white/[0.12] text-sm font-medium hover:text-white hover:bg-white/[0.06] transition-colors"
          >
            Read the Blog
          </Link>
        </div>
      </div>
    </main>
  );
}
