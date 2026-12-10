'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import ReactGA from 'react-ga4';
import { SiteProvider, useSite } from './SiteContext';

function scrollToId(id, offset = 76) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
}

function SiteShellInner({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { openInstallModal, showToast } = useSite();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const normalizedPath =
    pathname && pathname !== '/' ? pathname.replace(/\/+$/, '') : pathname;
  const isNexgen = normalizedPath?.startsWith('/nexgen');
  const isBlog = normalizedPath?.startsWith('/blog');
  const isHome = normalizedPath === '/';

  useEffect(() => {
    try {
      ReactGA.initialize('G-5FCRRZPEDL');
    } catch {
      // Ignore GA init errors in restricted environments
    }
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const goToAudit = () => {
    setMobileMenuOpen(false);
    if (normalizedPath === '/nexgen') {
      scrollToId('nx-audit-box', 124);
      setTimeout(() => {
        document.getElementById('audit-domain-input')?.focus();
      }, 380);
    } else {
      router.push('/nexgen/#nx-audit-box');
    }
  };

  const goToTechnology = () => {
    setMobileMenuOpen(false);
    if (isHome) {
      scrollToId('home-technology', 76);
    } else if (normalizedPath === '/nexgen') {
      scrollToId('nx-modules', 124);
    } else {
      router.push('/#home-technology');
    }
  };

  const goToCompany = () => {
    setMobileMenuOpen(false);
    if (isHome) {
      scrollToId('home-company', 76);
    } else {
      router.push('/#home-company');
    }
  };

  const goToPricing = () => {
    setMobileMenuOpen(false);
    if (normalizedPath === '/nexgen') {
      scrollToId('nx-pricing', 124);
    } else {
      router.push('/nexgen/#nx-pricing');
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-obsidian text-[#FAFAFA] selection:bg-white selection:text-obsidian">
      {/* FIXED TOP NAVBAR (Max 4 Links + Route Switcher + 1 Clean CTA) */}
      <header
        id="main-navbar"
        className="fixed top-0 inset-x-0 z-50 h-16 bg-obsidian/85 backdrop-blur-xl border-b border-white/[0.08]"
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Left: Wordmark + Live Route Pill Switcher */}
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <Link
              href="/"
              className="flex items-center gap-2.5 text-left group focus:outline-none"
            >
              <span className="w-6 h-6 rounded-md bg-white text-obsidian flex items-center justify-center font-semibold text-xs tracking-tighter group-hover:scale-105 transition-transform">
                A
              </span>
              <span className="font-semibold text-[15px] tracking-[-0.03em] text-white">
                AiShopLab
              </span>
            </Link>

            {/* Live Route Switcher */}
            <div className="inline-flex items-center p-0.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-[11px] font-mono">
              <Link
                href="/"
                className={`px-2.5 py-1 rounded-full transition-all duration-150 ${
                  !isNexgen
                    ? 'bg-white text-obsidian font-medium'
                    : 'text-zinc-400 hover:text-white'
                }`}
                aria-label="Switch to aishoplab.com root page"
              >
                <span className="hidden sm:inline">aishoplab.com</span> /
              </Link>
              <Link
                href="/nexgen/"
                className={`px-2.5 py-1 rounded-full transition-all duration-150 ${
                  isNexgen
                    ? 'bg-white text-obsidian font-medium'
                    : 'text-zinc-400 hover:text-white'
                }`}
                aria-label="Switch to aishoplab.com/nexgen product page"
              >
                /nexgen
              </Link>
            </div>
          </div>

          {/* Center: Navigation Links */}
          <nav
            className="hidden md:flex items-center gap-7 text-[13px] font-medium text-zinc-400"
            aria-label="Primary Navigation"
          >
            <Link
              href="/nexgen/"
              className={`hover:text-white transition-colors ${
                isNexgen ? 'text-white' : ''
              }`}
            >
              NexGen AI
            </Link>
            <button
              type="button"
              onClick={goToAudit}
              className="hover:text-white transition-colors"
            >
              AI Audit
            </button>
            <button
              type="button"
              onClick={goToTechnology}
              className="hover:text-white transition-colors"
            >
              Technology
            </button>
            <button
              type="button"
              onClick={goToCompany}
              className="hover:text-white transition-colors"
            >
              Company
            </button>
            <Link
              href="/blog/"
              className={`hover:text-white transition-colors ${
                isBlog ? 'text-white' : ''
              }`}
            >
              Blog
            </Link>
          </nav>

          {/* Right: Single Clean CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openInstallModal('Free Trial — 14 Days')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-obsidian text-[13px] font-medium tracking-[-0.01em] hover:bg-zinc-200 transition-colors"
            >
              <span>Install on Shopify</span>
            </button>

            <button
              type="button"
              id="mobile-menu-btn"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors"
              aria-label="Toggle navigation menu"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 7h16M4 17h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div
            id="mobile-menu"
            className="md:hidden bg-surface border-b border-white/[0.08] px-4 py-4 space-y-1"
          >
            <Link
              href="/nexgen/"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm text-zinc-200 hover:bg-white/[0.06]"
            >
              NexGen AI
            </Link>
            <button
              type="button"
              onClick={goToAudit}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm text-zinc-200 hover:bg-white/[0.06]"
            >
              AI Audit
            </button>
            <button
              type="button"
              onClick={goToTechnology}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm text-zinc-200 hover:bg-white/[0.06]"
            >
              Technology
            </button>
            <button
              type="button"
              onClick={goToCompany}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm text-zinc-200 hover:bg-white/[0.06]"
            >
              Company
            </button>
            <Link
              href="/blog/"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm text-zinc-200 hover:bg-white/[0.06]"
            >
              Blog
            </Link>
          </div>
        )}
      </header>

      {/* MAIN PAGE CONTENT */}
      <div className="flex-1 pt-16">{children}</div>

      {/* MINIMAL APPLE / LINEAR FOOTER */}
      <footer className="bg-obsidian border-t border-white/[0.08] py-14 text-xs text-zinc-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-white/[0.06]">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded bg-white text-obsidian flex items-center justify-center font-semibold text-[11px]">
                  A
                </span>
                <span className="font-semibold text-sm text-white tracking-tight">
                  AiShopLab
                </span>
              </div>
              <p className="mt-2.5 text-zinc-500 max-w-sm">
                Autonomous Intelligence for Modern Commerce. Architects of
                NexGen AI — Store Growth OS.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 font-medium">
              <Link
                href="/nexgen/"
                className="hover:text-white transition-colors"
              >
                NexGen AI
              </Link>
              <Link
                href="/blog/"
                className="hover:text-white transition-colors"
              >
                Blog
              </Link>
              <button
                type="button"
                onClick={goToAudit}
                className="hover:text-white transition-colors"
              >
                AI Audit
              </button>
              <button
                type="button"
                onClick={goToTechnology}
                className="hover:text-white transition-colors"
              >
                Architecture
              </button>
              <button
                type="button"
                onClick={goToPricing}
                className="hover:text-white transition-colors"
              >
                Pricing
              </button>
              <Link
                href="/nexgen/policy/"
                className="hover:text-white transition-colors"
              >
                Privacy
              </Link>
              <button
                type="button"
                onClick={() =>
                  showToast(
                    'GDPR Compliance: Automated customer/shop data erasure webhooks verified.'
                  )
                }
                className="hover:text-white transition-colors"
              >
                GDPR
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-[11px] text-zinc-500">
            <div>© 2026 AiShopLab OÜ. All rights reserved.</div>
            <div>Sarajevo, BA • Paju 1a, Tartu, EE</div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function SiteShell({ children }) {
  return (
    <SiteProvider>
      <SiteShellInner>{children}</SiteShellInner>
    </SiteProvider>
  );
}
