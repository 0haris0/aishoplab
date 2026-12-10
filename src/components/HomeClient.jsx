'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSite } from './SiteContext';

export default function HomeClient() {
  const router = useRouter();
  const { openBriefingModal, showToast } = useSite();
  const [executedActions, setExecutedActions] = useState(() => new Set());

  const isActionExecuted = (id) => executedActions.has(id);

  const executeHomeAction = (id) => {
    if (executedActions.has(id)) return;
    setExecutedActions((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });

    if (id === 1) {
      showToast(
        'Published /llms.txt and 14 structured GEO metafields via Shopify GraphQL.'
      );
    } else if (id === 2) {
      showToast(
        'Supplier PO alert dispatched for SKU-NG-402. $4,120 projected profit protected.'
      );
    } else if (id === 3) {
      showToast('Synced 28 DE-market SKUs via SHA-256 delta indexing.');
    }
  };

  const resetHomeCockpit = () => {
    setExecutedActions(new Set());
    showToast('Cockpit demo state reset.');
  };

  const profitValue = isActionExecuted(3) ? '$15,140' : '$14,820';
  const scoreValue = isActionExecuted(1) ? 99 : 96;
  const stockBadge = isActionExecuted(2) ? '1 Critical SKU' : '2 Critical SKUs';
  const stockRisk = isActionExecuted(2) ? '$2,360' : '$6,480';

  return (
    <main id="page-home" className="page-view">
      {/* 1. HERO SECTION (Dark #050507) */}
      <section className="relative bg-obsidian hero-top-light overflow-hidden border-b border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pt-28 sm:pb-32 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-zinc-300">
              AISHOPLAB • AI COMMERCE RESEARCH &amp; SYSTEMS
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-[72px] font-semibold tracking-display leading-[1.03] text-white max-w-4xl mx-auto">
            Autonomous Intelligence for Modern Commerce.
          </h1>

          <p className="mt-6 text-base sm:text-xl text-zinc-400 font-normal leading-relaxed max-w-2xl mx-auto">
            We architect AI-native operating systems, semantic catalog engines,
            and real-time profit intelligence for high-growth Shopify brands.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/nexgen/"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white text-obsidian text-sm font-medium tracking-[-0.01em] hover:bg-zinc-200 transition-colors text-center"
            >
              Explore NexGen AI
            </Link>
            <button
              type="button"
              onClick={() => router.push('/nexgen/#nx-audit-box')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-transparent text-white border border-white/[0.16] text-sm font-medium tracking-[-0.01em] hover:bg-white/[0.06] transition-colors"
            >
              Run Free AI Audit
            </button>
          </div>

          {/* Subtle Technical Credibility Bar */}
          <div className="mt-16 pt-8 border-t border-white/[0.06] grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            <div>
              <div className="font-mono text-xs text-zinc-500 uppercase tracking-wider">
                Flagship OS
              </div>
              <div className="mt-1 text-sm font-medium text-zinc-200">
                NexGen AI v2.4
              </div>
            </div>
            <div>
              <div className="font-mono text-xs text-zinc-500 uppercase tracking-wider">
                Vector Core
              </div>
              <div className="mt-1 text-sm font-medium text-zinc-200">
                pgvector HNSW + SHA-256
              </div>
            </div>
            <div>
              <div className="font-mono text-xs text-zinc-500 uppercase tracking-wider">
                Shopify Native
              </div>
              <div className="mt-1 text-sm font-medium text-zinc-200">
                Polaris v12+ • GraphQL
              </div>
            </div>
            <div>
              <div className="font-mono text-xs text-zinc-500 uppercase tracking-wider">
                Engineering Hubs
              </div>
              <div className="mt-1 text-sm font-medium text-zinc-200">
                Sarajevo &amp; Tartu, EU
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FULL-BLEED FLAGSHIP PRODUCT SPOTLIGHT (Dark #050507) */}
      <section className="bg-obsidian py-24 sm:py-32 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500 mb-3">
                FLAGSHIP SYSTEM
              </p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-display text-white">
                NexGen AI — Store Growth OS.
              </h2>
              <p className="mt-4 text-zinc-400 text-base sm:text-lg max-w-2xl">
                One unified cockpit connecting real-time net profit telemetry,
                14-day stockout velocity, and 36-check Generative Engine
                Optimization for Google and ChatGPT shopping agents.
              </p>
            </div>
            <div>
              <Link
                href="/nexgen/"
                className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-zinc-300 transition-colors group"
              >
                <span>Deep dive into NexGen AI</span>
                <span className="group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </Link>
            </div>
          </div>

          {/* High-Resolution Interactive Dark Cockpit Dashboard Frame */}
          <div className="rounded-2xl bg-surface border border-white/[0.09] shadow-2xl overflow-hidden">
            {/* Window Chrome */}
            <div className="px-4 sm:px-6 py-3.5 bg-elevated/70 border-b border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                </div>
                <span className="text-xs font-mono text-zinc-400">
                  nexgen.aishoplab.com / cockpit
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs font-mono">
                <span className="inline-flex items-center gap-1.5 text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Shopify GraphQL Synced • 14ms
                </span>
                <button
                  type="button"
                  onClick={resetHomeCockpit}
                  className="text-zinc-500 hover:text-zinc-300 transition-colors underline underline-offset-4"
                >
                  Reset Demo
                </button>
              </div>
            </div>

            {/* Cockpit Content */}
            <div className="p-5 sm:p-8 space-y-6">
              {/* Top 3 KPI Telemetry Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* KPI 1: True Net Profit */}
                <div className="rounded-xl bg-obsidian/80 border border-white/[0.07] p-5">
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span>True Net Profit (30d)</span>
                    <span className="font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                      31.4% margin
                    </span>
                  </div>
                  <div className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-white tabular-nums">
                    {profitValue}
                  </div>
                  <div className="mt-3 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-zinc-500">
                    <span>Rev $47.2k − COGS $19.1k − Ads $13.3k</span>
                  </div>
                </div>

                {/* KPI 2: AI Readiness Score */}
                <div className="rounded-xl bg-obsidian/80 border border-white/[0.07] p-5">
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span>AI Readiness Score (GEO)</span>
                    <span className="font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                      llms.txt Active
                    </span>
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-semibold tracking-tight text-white tabular-nums">
                      {scoreValue}
                    </span>
                    <span className="text-sm font-mono text-zinc-500">
                      /100
                    </span>
                  </div>
                  <div className="mt-3 w-full h-1.5 rounded-full bg-white/[0.07] overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                      style={{ width: `${scoreValue}%` }}
                    />
                  </div>
                </div>

                {/* KPI 3: 14-Day Stockout Radar */}
                <div className="rounded-xl bg-obsidian/80 border border-white/[0.07] p-5">
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span>14-Day Stockout Radar</span>
                    <span className="font-mono text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full">
                      {stockBadge}
                    </span>
                  </div>
                  <div className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-white tabular-nums">
                    {stockRisk}
                  </div>
                  <div className="mt-3 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-zinc-500">
                    <span>Projected 14d revenue at risk</span>
                    <span className="text-amber-400">Velocity Alert</span>
                  </div>
                </div>
              </div>

              {/* Interactive Morning Briefing — 1-Click Action Dispatcher */}
              <div className="rounded-xl bg-obsidian/80 border border-white/[0.07] p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/[0.07]">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono uppercase tracking-wider text-blue-400">
                        Morning Briefing
                      </span>
                      <span className="text-zinc-600">•</span>
                      <span className="text-xs text-zinc-400">
                        1-Click Action Dispatcher
                      </span>
                    </div>
                    <h3 className="mt-1 text-base font-medium text-white">
                      Prioritized autonomous actions ready for execution
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-zinc-400 tabular-nums">
                    {executedActions.size} of 3 executed
                  </span>
                </div>

                <div className="mt-4 divide-y divide-white/[0.06]">
                  {/* Action 1 */}
                  <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isActionExecuted(1)
                              ? 'bg-emerald-500'
                              : 'bg-amber-500'
                          }`}
                        />
                        <span className="text-sm font-medium text-white">
                          Publish missing{' '}
                          <code className="font-mono text-xs text-zinc-300 bg-white/[0.06] px-1.5 py-0.5 rounded">
                            /llms.txt
                          </code>{' '}
                          &amp; 14 GEO metafields
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 pl-4">
                        Unlocks ChatGPT Shopping &amp; Perplexity retrieval for
                        your top-margin outerwear collection.
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={isActionExecuted(1)}
                      onClick={() => executeHomeAction(1)}
                      className={
                        isActionExecuted(1)
                          ? 'shrink-0 px-4 py-2 rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-mono cursor-default'
                          : 'shrink-0 px-4 py-2 rounded-lg bg-white text-obsidian text-xs font-medium hover:bg-zinc-200 transition-colors'
                      }
                    >
                      {isActionExecuted(1) ? 'Executed ✓' : 'Execute Fix'}
                    </button>
                  </div>

                  {/* Action 2 */}
                  <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isActionExecuted(2)
                              ? 'bg-emerald-500'
                              : 'bg-amber-500'
                          }`}
                        />
                        <span className="text-sm font-medium text-white">
                          Trigger PO alert for{' '}
                          <span className="font-mono text-xs text-zinc-300">
                            SKU-NG-402
                          </span>{' '}
                          (3 days stock left)
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 pl-4">
                        Current velocity 18.4 units/day. Protects $4,120 in
                        projected net profit over the next 14 days.
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={isActionExecuted(2)}
                      onClick={() => executeHomeAction(2)}
                      className={
                        isActionExecuted(2)
                          ? 'shrink-0 px-4 py-2 rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-mono cursor-default'
                          : 'shrink-0 px-4 py-2 rounded-lg bg-white text-obsidian text-xs font-medium hover:bg-zinc-200 transition-colors'
                      }
                    >
                      {isActionExecuted(2) ? 'Executed ✓' : 'Execute Fix'}
                    </button>
                  </div>

                  {/* Action 3 */}
                  <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isActionExecuted(3)
                              ? 'bg-emerald-500'
                              : 'bg-blue-500'
                          }`}
                        />
                        <span className="text-sm font-medium text-white">
                          Sync COGS delta on 28 German-market SKUs &amp;
                          localize GEO specs
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 pl-4">
                        Corrects reported margin blindspot (+2.1% accuracy) via
                        SHA-256 delta indexing.
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={isActionExecuted(3)}
                      onClick={() => executeHomeAction(3)}
                      className={
                        isActionExecuted(3)
                          ? 'shrink-0 px-4 py-2 rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-mono cursor-default'
                          : 'shrink-0 px-4 py-2 rounded-lg bg-white text-obsidian text-xs font-medium hover:bg-zinc-200 transition-colors'
                      }
                    >
                      {isActionExecuted(3) ? 'Executed ✓' : 'Execute Fix'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THE APP-BLOAT TAX VS. UNIFIED OS (Light #FAFAFA) */}
      <section className="bg-paper text-ink py-24 sm:py-32 border-b border-black/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500 mb-3">
              ARCHITECTURAL CONSOLIDATION
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-display text-ink leading-[1.06]">
              End the Shopify App-Bloat Tax.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-zinc-600 leading-relaxed">
              Running five disconnected utilities creates conflicting profit
              numbers, slow storefront scripts, and blind AI optimization.
              NexGen AI unifies every signal into one shared data graph.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left: Legacy Fragmented Stack */}
            <div className="rounded-2xl bg-white border border-black/[0.08] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-black/[0.06]">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                      LEGACY APPROACH
                    </span>
                    <h3 className="mt-1 text-xl font-semibold tracking-tight text-ink">
                      Fragmented 5-App Stack
                    </h3>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-semibold text-zinc-900 tabular-nums">
                      $215
                      <span className="text-sm font-normal text-zinc-500">
                        /mo
                      </span>
                    </div>
                    <div className="text-[11px] font-mono text-zinc-400">
                      5 separate invoices
                    </div>
                  </div>
                </div>

                <ul className="mt-6 space-y-3.5 text-sm">
                  <li className="flex items-center justify-between py-2 border-b border-black/[0.04]">
                    <span className="text-zinc-700">
                      Standalone Profit Tracker
                    </span>
                    <span className="font-mono text-zinc-500 tabular-nums">
                      $49/mo
                    </span>
                  </li>
                  <li className="flex items-center justify-between py-2 border-b border-black/[0.04]">
                    <span className="text-zinc-700">
                      Legacy SEO Description App
                    </span>
                    <span className="font-mono text-zinc-500 tabular-nums">
                      $39/mo
                    </span>
                  </li>
                  <li className="flex items-center justify-between py-2 border-b border-black/[0.04]">
                    <span className="text-zinc-700">
                      Catalog Translation Plugin
                    </span>
                    <span className="font-mono text-zinc-500 tabular-nums">
                      $39/mo
                    </span>
                  </li>
                  <li className="flex items-center justify-between py-2 border-b border-black/[0.04]">
                    <span className="text-zinc-700">AI Blog Generator</span>
                    <span className="font-mono text-zinc-500 tabular-nums">
                      $29/mo
                    </span>
                  </li>
                  <li className="flex items-center justify-between py-2">
                    <span className="text-zinc-700">
                      Inventory &amp; Stockout Alerts
                    </span>
                    <span className="font-mono text-zinc-500 tabular-nums">
                      $59/mo
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-black/[0.06] flex flex-wrap gap-2 text-xs text-zinc-500">
                <span className="px-2.5 py-1 rounded-md bg-zinc-100">
                  Conflicting COGS &amp; margin data
                </span>
                <span className="px-2.5 py-1 rounded-md bg-zinc-100">
                  No shared semantic index
                </span>
                <span className="px-2.5 py-1 rounded-md bg-zinc-100">
                  Zero llms.txt readiness
                </span>
              </div>
            </div>

            {/* Right: NexGen AI Unified Data Graph */}
            <div className="rounded-2xl bg-obsidian text-white border border-black/10 p-6 sm:p-8 flex flex-col justify-between shadow-xl">
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-white/[0.08]">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                      AISHOPLAB ARCHITECTURE
                    </span>
                    <h3 className="mt-1 text-xl font-semibold tracking-tight text-white">
                      NexGen AI Unified Data Graph
                    </h3>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-semibold text-white tabular-nums">
                      $19.99
                      <span className="text-sm font-normal text-zinc-400">
                        /mo
                      </span>
                    </div>
                    <div className="text-[11px] font-mono text-emerald-400">
                      Up to 90% cost reduction
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="mt-1 w-4 h-4 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center text-[10px] shrink-0">
                      ✓
                    </span>
                    <div>
                      <div className="text-sm font-medium text-white">
                        One Source of Profit &amp; Inventory Truth
                      </div>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        Auto-Blog and GEO Optimizer never waste crawl budget on
                        out-of-stock or negative-margin SKUs.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-1 w-4 h-4 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center text-[10px] shrink-0">
                      ✓
                    </span>
                    <div>
                      <div className="text-sm font-medium text-white">
                        Shared Semantic Vector Core
                      </div>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        One SHA-256 delta scan powers 36-Check GEO, multilingual
                        localization, and Search API endpoints.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-1 w-4 h-4 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center text-[10px] shrink-0">
                      ✓
                    </span>
                    <div>
                      <div className="text-sm font-medium text-white">
                        Zero Theme Bloat — Native Shopify Embedded OS
                      </div>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        Polaris v12+, App Bridge session tokens, and GraphQL
                        Admin API with zero storefront slowdown.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-white/[0.08] flex items-center justify-between">
                <span className="text-xs font-mono text-zinc-400">
                  14-day free trial • All 5 modules
                </span>
                <Link
                  href="/nexgen/"
                  className="px-4 py-2 rounded-full bg-white text-obsidian text-xs font-medium hover:bg-zinc-200 transition-colors"
                >
                  Explore Full Architecture →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ARCHITECTURE BENTO GRID (Dark #050507) */}
      <section
        id="home-technology"
        className="bg-obsidian py-24 sm:py-32 border-b border-white/[0.06]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500 mb-3">
              ENGINEERING FOUNDATION
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-display text-white">
              Engineered like infrastructure, not a prompt wrapper.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Card 1: Semantic Vector Index (7 cols) */}
            <div className="md:col-span-7 rounded-2xl bg-surface border border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    01 / SEMANTIC VECTOR INDEX
                  </span>
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-white/[0.05] text-zinc-300 border border-white/[0.08]">
                    pgvector HNSW
                  </span>
                </div>
                <h3 className="text-2xl font-semibold tracking-tight text-white">
                  Delta-Synced Embeddings with SHA-256 Hashing
                </h3>
                <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                  Every product record is fingerprinted with SHA-256 before
                  embedding via{' '}
                  <code className="font-mono text-zinc-200">
                    text-embedding-3-small
                  </code>{' '}
                  into PostgreSQL{' '}
                  <code className="font-mono text-zinc-200">pgvector</code> HNSW
                  indexes. Unchanged SKUs are skipped automatically, eliminating
                  redundant compute on 10,000+ SKU catalogs.
                </p>
              </div>
              <div className="mt-8 rounded-xl bg-obsidian border border-white/[0.07] p-4 font-mono text-xs text-zinc-400 overflow-x-auto">
                <div className="flex items-center justify-between text-zinc-500 mb-2">
                  <span>delta_sync_pipeline.ts</span>
                  <span className="text-emerald-400">83.6% compute saved</span>
                </div>
                <code>
                  hash(sku_payload) === stored_sha256 ?{' '}
                  <span className="text-zinc-500">SKIP</span> :{' '}
                  <span className="text-emerald-400">
                    UPSERT_HNSW_VECTOR(1536d)
                  </span>
                </code>
              </div>
            </div>

            {/* Card 2: Real-Time Profit Engine (5 cols) */}
            <div className="md:col-span-5 rounded-2xl bg-surface border border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    02 / PROFIT ENGINE
                  </span>
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    &lt; 35ms p95
                  </span>
                </div>
                <h3 className="text-2xl font-semibold tracking-tight text-white">
                  Database-Level Prisma Aggregations
                </h3>
                <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                  Zero client-side spreadsheet lag. Pooled PostgreSQL
                  aggregations compute{' '}
                  <code className="font-mono text-zinc-200">
                    Revenue − COGS − Ad Spend − Fees
                  </code>{' '}
                  directly inside the database layer in milliseconds.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-2 font-mono text-center">
                <div className="rounded-lg bg-obsidian border border-white/[0.07] p-3">
                  <div className="text-[10px] text-zinc-500">QUERY</div>
                  <div className="text-sm text-white mt-1 tabular-nums">
                    18ms
                  </div>
                </div>
                <div className="rounded-lg bg-obsidian border border-white/[0.07] p-3">
                  <div className="text-[10px] text-zinc-500">POOL</div>
                  <div className="text-sm text-white mt-1">PgBouncer</div>
                </div>
                <div className="rounded-lg bg-obsidian border border-white/[0.07] p-3">
                  <div className="text-[10px] text-zinc-500">ACCURACY</div>
                  <div className="text-sm text-emerald-400 mt-1 tabular-nums">
                    99.98%
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3: Shopify-Native & Async Core (5 cols) */}
            <div className="md:col-span-5 rounded-2xl bg-surface border border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    03 / SHOPIFY-NATIVE CORE
                  </span>
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-white/[0.05] text-zinc-300 border border-white/[0.08]">
                    GraphQL Admin
                  </span>
                </div>
                <h3 className="text-2xl font-semibold tracking-tight text-white">
                  Polaris v12+ &amp; Durable Async Pipelines
                </h3>
                <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                  Native Shopify embedded UX secured via App Bridge session
                  tokens, backed by{' '}
                  <code className="font-mono text-zinc-200">Inngest</code>{' '}
                  background workflows for bulk catalog jobs and{' '}
                  <code className="font-mono text-zinc-200">Resend</code> for
                  executive morning briefings.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-2 font-mono text-[11px] text-zinc-300">
                <span className="px-2.5 py-1 rounded-md bg-obsidian border border-white/[0.08]">
                  Polaris v12+
                </span>
                <span className="px-2.5 py-1 rounded-md bg-obsidian border border-white/[0.08]">
                  App Bridge JWT
                </span>
                <span className="px-2.5 py-1 rounded-md bg-obsidian border border-white/[0.08]">
                  Inngest
                </span>
                <span className="px-2.5 py-1 rounded-md bg-obsidian border border-white/[0.08]">
                  Resend
                </span>
              </div>
            </div>

            {/* Card 4: European Presence (7 cols) */}
            <div
              id="home-company"
              className="md:col-span-7 rounded-2xl bg-surface border border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    04 / EUROPEAN PRESENCE
                  </span>
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-white/[0.05] text-zinc-300 border border-white/[0.08]">
                    GDPR Native
                  </span>
                </div>
                <h3 className="text-2xl font-semibold tracking-tight text-white">
                  Built in Europe. Deployed Globally.
                </h3>
                <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                  Operating across two verified European hubs uniting deep AI
                  systems engineering with Estonia&apos;s digital-first EU
                  corporate infrastructure.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-obsidian border border-white/[0.07] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-white">
                      Sarajevo
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500">
                      BA • CET
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-zinc-400">
                    Core Engineering &amp; AI R&amp;D
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-zinc-500">
                    Sarajevo, Bosnia &amp; Herzegovina
                  </p>
                </div>
                <div className="rounded-xl bg-obsidian border border-white/[0.07] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-white">
                      Tartu
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500">
                      EE • EET
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-zinc-400">
                    EU Corporate Operations
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-zinc-500">
                    Paju 1a, 50603 Tartu, Estonia
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ENTERPRISE & CUSTOM SYSTEMS (Subtle Light #FAFAFA Block) */}
      <section className="bg-paper text-ink py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-white border border-black/[0.08] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500 mb-3">
                ENTERPRISE &amp; API-FIRST SYSTEMS
              </p>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-display text-ink">
                Shopify Plus, Headless &amp; Multi-Platform AI Search.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed">
                For high-volume brands operating on Shopify Plus, Custom
                Headless, WooCommerce, or Magento, our engineering team provides
                dedicated Search API &amp; GEO Engine deployments with custom
                SLA, IP allowlisting, and private vector clusters.
              </p>
            </div>
            <div className="shrink-0 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={openBriefingModal}
                className="px-6 py-3.5 rounded-full bg-ink text-white text-sm font-medium hover:bg-zinc-800 transition-colors"
              >
                Request Technical Briefing
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
