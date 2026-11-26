'use client';

import { useEffect, useRef, useState } from 'react';
import { useSite } from './SiteContext';

const AUDIT_PRESETS = {
  'nordicgear.shop': {
    current: 24,
    projected: 96,
    llms: 'Missing (404)',
    meta: '19% Complete',
    gpt: 'Critical',
    margin: 'Detected ($4.2k/mo)',
  },
  'velvetbeauty.co': {
    current: 31,
    projected: 97,
    llms: 'Missing (404)',
    meta: '27% Complete',
    gpt: 'Low Citations',
    margin: 'Ad-Fee Drift Detected',
  },
  'apexcycles.store': {
    current: 18,
    projected: 95,
    llms: 'Blocked / Missing',
    meta: '14% Complete',
    gpt: 'Invisible to Agents',
    margin: 'Detected (COGS Gap)',
  },
};

const PROTOCOL_DATA = [
  {
    time: '08:00',
    title: 'Cockpit & Issue Center',
    subtitle: '1-Click Action Dispatcher',
    module: 'MODULE: HOME / COCKPIT • RESEND BRIEFING',
    desc: 'Open your daily executive summary delivered via Resend. Review the top 3 profit-impacting bottlenecks in the Issue Center and dispatch fixes in one click—no manual hunting across 10 Shopify menus.',
    target: 'nx-overview',
  },
  {
    time: '08:02',
    title: 'True Profit & WorldMap',
    subtitle: 'Net margin by market',
    module: 'MODULE: ANALYTICS • TRUE PROFIT RADAR & WORLDMAP',
    desc: 'Verify yesterday’s actual net profit after COGS, ad spend, and shipping fees. Inspect the dark TopoJSON WorldMap to spot high-margin European and North American regions ready to scale.',
    target: 'nx-profit',
  },
  {
    time: '08:03',
    title: '14-Day Stockout Radar',
    subtitle: 'Velocity & PO protection',
    module: 'MODULE: ANALYTICS • 14-DAY STOCKOUT RADAR',
    desc: 'Check weighted daily SKU velocity to intercept stockouts 14 days early. Draft supplier purchase order alerts before bestsellers hit zero inventory and burn paid acquisition budget.',
    target: 'nx-operations',
  },
  {
    time: '08:04',
    title: '36-Check GEO & Localization',
    subtitle: 'AI discovery & global scale',
    module: 'MODULE: PRODUCTS & CONTENT • 36-CHECK GEO & LOCALIZATION',
    desc: 'Approve UnifiedFieldDiff proposals for newly added SKUs, refresh /llms.txt for ChatGPT shopping agents, and sync localized metafields across EN, DE, FR, and ES storefronts.',
    target: 'nx-geo',
  },
];

const PROFIT_RANGES = {
  today: {
    rev: '$5,120',
    cogs: '−$1,710',
    cogsPct: '33.4%',
    cogsW: 33.4,
    ads: '−$1,080',
    adsPct: '21.1%',
    adsW: 21.1,
    fees: '−$625',
    feesPct: '12.2%',
    feesW: 12.2,
    net: '$1,705',
    margin: '33.3% net margin',
    netW: 33.3,
    roas: 'Blended ROAS 4.74x • POAS 1.58x',
  },
  '7d': {
    rev: '$34,900',
    cogs: '−$11,935',
    cogsPct: '34.2%',
    cogsW: 34.2,
    ads: '−$7,850',
    adsPct: '22.5%',
    adsW: 22.5,
    fees: '−$4,395',
    feesPct: '12.6%',
    feesW: 12.6,
    net: '$10,720',
    margin: '30.7% net margin',
    netW: 30.7,
    roas: 'Blended ROAS 4.45x • POAS 1.37x',
  },
  '30d': {
    rev: '$142,800',
    cogs: '−$48,550',
    cogsPct: '34.0%',
    cogsW: 34.0,
    ads: '−$31,410',
    adsPct: '22.0%',
    adsW: 22.0,
    fees: '−$17,990',
    feesPct: '12.6%',
    feesW: 12.6,
    net: '$44,850',
    margin: '31.4% net margin',
    netW: 31.4,
    roas: 'Blended ROAS 4.55x • POAS 1.43x',
  },
};

const MARKET_TELEMETRY = {
  US: {
    name: 'United States',
    orders: '412 orders • Top: Alpine Merino Shell',
    rev: '$64,200',
    margin: '33.2% net margin',
  },
  DE: {
    name: 'Germany',
    orders: '238 orders • Top: Nordic Gore-Tex Pack 28L',
    rev: '$36,840',
    margin: '31.8% net margin',
  },
  UK: {
    name: 'United Kingdom',
    orders: '149 orders • Top: Thermal Base Layer Pro',
    rev: '$21,490',
    margin: '29.4% net margin',
  },
  NL: {
    name: 'Netherlands',
    orders: '84 orders • Top: Alpine Merino Shell',
    rev: '$12,180',
    margin: '32.6% net margin',
  },
  CA: {
    name: 'Canada',
    orders: '56 orders • Top: Thermal Base Layer Pro',
    rev: '$8,090',
    margin: '28.9% net margin',
  },
};

const LOCALE_SAMPLES = {
  EN: {
    title: 'Alpine Merino 3L Hardshell Jacket',
    desc: 'Engineered for sub-zero alpine touring with a 20,000mm waterproof membrane and ethical 200gsm Merino wool interior.',
    slug: '/en/products/alpine-merino-3l-hardshell',
    header: 'SHOPIFY LOCALIZED GEO METAFIELDS (EN)',
    meta: '{\n  "waterproof": "20,000mm membrane",\n  "lining": "200gsm Merino Wool",\n  "season": "Winter Alpine (-15C)"\n}',
  },
  DE: {
    title: 'Alpine Merino 3L Hardshell-Jacke (20.000mm)',
    desc: 'Entwickelt für Skitouren bei Minusgraden mit 20.000mm wasserdichter Membran und ethischer 200g/m² Merinowolle-Innenschicht.',
    slug: '/de/products/alpine-merino-3l-hardshell-jacke',
    header: 'SHOPIFY LOCALIZED GEO METAFIELDS (DE)',
    meta: '{\n  "wassersaeule": "20.000mm Membran",\n  "futter": "200g/m² Merinowolle",\n  "einsatz": "Hochalpin Winter (-15°C)"\n}',
  },
  FR: {
    title: 'Veste Hardshell Alpine Mérinos 3 Couches',
    desc: 'Conçue pour le ski de randonnée par grand froid avec une membrane imperméable 20 000 mm et une doublure en laine mérinos 200 g/m².',
    slug: '/fr/products/veste-hardshell-alpine-merinos-3l',
    header: 'SHOPIFY LOCALIZED GEO METAFIELDS (FR)',
    meta: '{\n  "impermeabilite": "Membrane 20 000 mm",\n  "doublure": "Laine Mérinos 200 g/m²",\n  "usage": "Alpinisme Hiver (-15°C)"\n}',
  },
  ES: {
    title: 'Chaqueta Hardshell Alpine Merino 3 Capas',
    desc: 'Diseñada para travesía alpina bajo cero con membrana impermeable de 20.000 mm e interior de lana Merino ética de 200 g/m².',
    slug: '/es/products/chaqueta-hardshell-alpine-merino-3l',
    header: 'SHOPIFY LOCALIZED GEO METAFIELDS (ES)',
    meta: '{\n  "impermeabilidad": "Membrana 20.000 mm",\n  "forro": "Lana Merino 200 g/m²",\n  "temporada": "Alpinismo Invierno (-15°C)"\n}',
  },
};

const MODULE_SPECS = {
  cockpit: [
    {
      tag: 'COMMAND',
      title: 'Morning Briefing & Resend Digest',
      desc: 'Daily executive snapshot synthesizing profit shifts, urgent stockouts, and AI catalog readiness into a single calm interface.',
    },
    {
      tag: 'EXECUTION',
      title: '1-Click Action Dispatcher',
      desc: 'Execute GraphQL catalog patches, metafield pushes, and stockout workflows directly from prioritized cards without navigating nested menus.',
    },
    {
      tag: 'TRIAGE',
      title: 'Issue Center & AI Store Audit',
      desc: 'Continuous diagnostic scoring surfaces critical GEO, schema, and margin blindspots ranked strictly by revenue impact.',
    },
  ],
  analytics: [
    {
      tag: 'PROFITABILITY',
      title: 'True Profit Radar & MetricCard',
      desc: 'Database-level Prisma aggregations compute Revenue − COGS − Ad Spend − Fees in real time with sub-35ms query performance.',
    },
    {
      tag: 'INVENTORY',
      title: '14-Day Stockout Radar & PredictionCard',
      desc: 'Weighted sales velocity modeling identifies hero SKUs approaching zero stock two weeks ahead of disruption.',
    },
    {
      tag: 'GEOGRAPHY',
      title: 'Local TopoJSON WorldMap & ReportCard',
      desc: 'Zero-dependency vector geography visualizes revenue and true net margin across international markets with exportable reports.',
    },
  ],
  products: [
    {
      tag: 'OPTIMIZATION',
      title: '36-Check AI Optimizer & GEO',
      desc: 'Audits and upgrades every SKU across 36 conversion, schema, and AI-agent discoverability checks including live /llms.txt endpoints.',
    },
    {
      tag: 'TRANSPARENCY',
      title: 'UnifiedFieldDiff Inspector',
      desc: 'Inspect exact before-and-after field changes (18/100 → 96/100) with granular rollback before committing to Shopify.',
    },
    {
      tag: 'SCALE',
      title: 'Bulk Engine & SHA-256 Delta Sync',
      desc: 'Inngest background workers process large catalogs asynchronously while skipping unchanged SKUs via SHA-256 fingerprinting.',
    },
  ],
  content: [
    {
      tag: 'EDITORIAL',
      title: 'AI Copywriter & Auto-Blog Engine',
      desc: 'Generates structured buying guides and comparison articles automatically tied to high-margin, in-stock products.',
    },
    {
      tag: 'GLOBAL',
      title: 'Multilingual Catalog Localization',
      desc: 'Translates storefront copy, URL handles, and AI metafields simultaneously to unlock international AI search visibility.',
    },
    {
      tag: 'DISCOVERY',
      title: 'AI Shopping Agent Payload Sync',
      desc: 'Keeps product specs, pricing, and availability synchronized across JSON-LD, Shopify Metafields, and llms.txt markdown.',
    },
  ],
  settings: [
    {
      tag: 'VECTOR CORE',
      title: 'PostgreSQL pgvector HNSW Index',
      desc: 'High-speed semantic retrieval powered by text-embedding-3-small (1536d) with pooled database connections.',
    },
    {
      tag: 'API ACCESS',
      title: 'Search API & Key Management',
      desc: 'Generate scoped API keys for headless storefronts, custom search bars, and Shopify Plus extensions.',
      copyKey: true,
    },
    {
      tag: 'SECURITY',
      title: 'OAuth 2.0, IP Allowlist & GDPR',
      desc: 'Shopify App Bridge session tokens, enterprise IP allowlisting, and automated GDPR webhook compliance operated from the EU.',
    },
  ],
};

const SUBNAV_ITEMS = [
  { id: 'nx-overview', label: 'Overview' },
  { id: 'nx-profit', label: 'True Profit' },
  { id: 'nx-geo', label: 'AI Catalog & GEO' },
  { id: 'nx-operations', label: 'Operations' },
  { id: 'nx-modules', label: 'All 5 Modules' },
  { id: 'nx-pricing', label: 'Pricing' },
];

export default function NexGenClient() {
  const { openInstallModal, showToast } = useSite();
  const auditInputRef = useRef(null);

  // Sub-nav active state
  const [activeSubnav, setActiveSubnav] = useState('nx-overview');

  // Tier 1: Live AI Store Audit
  const [auditInput, setAuditInput] = useState('');
  const [auditScanning, setAuditScanning] = useState(false);
  const [auditScanPct, setAuditScanPct] = useState(10);
  const [auditScanStep, setAuditScanStep] = useState(
    'Inspecting storefront schema & /llms.txt...'
  );
  const [auditResult, setAuditResult] = useState(null);

  // Tier 1: Issue Center
  const [resolvedIssues, setResolvedIssues] = useState(() => new Set());
  const [healthScore, setHealthScore] = useState(74);

  // Morning Protocol Strip
  const [protocolIdx, setProtocolIdx] = useState(0);

  // Tier 2: True Profit Radar
  const [profitRange, setProfitRange] = useState('30d');

  // Tier 2: Stockout Radar PO Drafted
  const [draftedPo, setDraftedPo] = useState(() => new Set());

  // Tier 2: WorldMap selected market
  const [selectedMarket, setSelectedMarket] = useState('US');

  // Tier 3: GEO mode & Diff Slider
  const [geoMode, setGeoMode] = useState('diff'); // 'diff' | 'agent'
  const [diffSlider, setDiffSlider] = useState(100);
  const [agentSubView, setAgentSubView] = useState('bot'); // 'human' | 'bot'

  // Tier 3: Progressive Disclosure Tabs
  const [contentTab, setContentTab] = useState('bulk'); // 'bulk' | 'blog' | 'i18n'
  const [bulkScanning, setBulkScanning] = useState(false);
  const [bulkSkipW, setBulkSkipW] = useState(83.6);
  const [bulkOptW, setBulkOptW] = useState(16.4);
  const [bulkPct, setBulkPct] = useState(100);
  const [publishedBlogs, setPublishedBlogs] = useState(() => new Set());
  const [activeLocale, setActiveLocale] = useState('EN');

  // Tier 4: 5-Module Explorer
  const [moduleTab, setModuleTab] = useState('cockpit');

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 124;
    window.scrollTo({ top, behavior: 'smooth' });
    setActiveSubnav(id);
  };

  // Support deep links like /nexgen#nx-audit-box or /nexgen#nx-pricing
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hash = window.location.hash?.replace('#', '');
    if (hash) {
      setTimeout(() => {
        scrollToSection(hash);
        if (hash === 'nx-audit-box') {
          setTimeout(() => auditInputRef.current?.focus(), 380);
        }
      }, 100);
    }
  }, []);

  // Live AI Store Audit
  const runAiStoreAudit = (rawDomain) => {
    let domain = (rawDomain ?? auditInput)
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\//, '')
      .replace(/\/.*$/, '');
    if (!domain) {
      domain = 'nordicgear.shop';
      setAuditInput(domain);
    } else if (rawDomain !== undefined) {
      setAuditInput(domain);
    }

    setAuditResult(null);
    setAuditScanning(true);
    setAuditScanPct(10);

    const steps = [
      { p: 25, t: `Resolving ${domain} & checking /llms.txt...` },
      { p: 58, t: 'Inspecting Shopify metafields & JSON-LD schema...' },
      { p: 84, t: 'Simulating ChatGPT & Perplexity shopping retrieval...' },
      { p: 100, t: 'Compiling 36-Check GEO & Profit Readiness Scorecard...' },
    ];

    steps.forEach((s, idx) => {
      setTimeout(() => {
        setAuditScanPct(s.p);
        setAuditScanStep(s.t);
      }, idx * 210);
    });

    setTimeout(() => {
      const preset = AUDIT_PRESETS[domain] || {
        current: 22 + (domain.length % 14),
        projected: 96,
        llms: 'Missing (404)',
        meta: `${16 + (domain.length % 12)}% Complete`,
        gpt: 'Critical',
        margin: 'Detected',
      };
      setAuditResult({ domain, ...preset });
      setAuditScanning(false);
    }, 920);
  };

  const simulateOneClickFixJump = () => {
    scrollToSection('nx-geo');
    setGeoMode('diff');
    setDiffSlider(0);
    setTimeout(() => {
      setDiffSlider(100);
      showToast('Simulated 36-Check GEO transformation: 18/100 → 96/100.');
    }, 450);
  };

  // Issue Center
  const resolveIssue = (id, deltaPts) => {
    if (resolvedIssues.has(id)) return;
    setResolvedIssues((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    const nextScore = Math.min(98, healthScore + deltaPts);
    setHealthScore(nextScore);
    showToast(`Issue #${id} resolved. Store Health increased to ${nextScore}/100.`);
  };

  const resetIssues = () => {
    setResolvedIssues(new Set());
    setHealthScore(74);
  };

  // Stockout Radar
  const draftPoAlert = (sku) => {
    if (draftedPo.has(sku)) return;
    setDraftedPo((prev) => {
      const next = new Set(prev);
      next.add(sku);
      return next;
    });
    showToast(`Reorder PO alert drafted for ${sku} and queued via Resend.`);
  };

  // Bulk Delta Scan simulation
  const runBulkDeltaSim = () => {
    if (bulkScanning) return;
    setBulkScanning(true);
    setBulkSkipW(10);
    setBulkOptW(0);
    setBulkPct(12);

    setTimeout(() => {
      setBulkSkipW(83.6);
      setBulkOptW(8);
      setBulkPct(91);
    }, 320);

    setTimeout(() => {
      setBulkOptW(16.4);
      setBulkPct(100);
      setBulkScanning(false);
      showToast(
        'Delta scan complete: 1,188 unchanged SKUs skipped, 232 updated in pgvector.'
      );
    }, 820);
  };

  const publishBlogItem = (idx) => {
    if (publishedBlogs.has(idx)) return;
    setPublishedBlogs((prev) => {
      const next = new Set(prev);
      next.add(idx);
      return next;
    });
    showToast(
      'GEO article published to Shopify Blog with internal high-margin SKU links.'
    );
  };

  const copySampleApiKey = () => {
    const key = 'nx_live_8f92a7c0e1b44d2298a1f3094c1e';
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard
        .writeText(key)
        .then(() => showToast('Demo Search API key copied to clipboard.'))
        .catch(() => showToast('Search API key ready: nx_live_8f92a...4c1e'));
    } else {
      showToast('Search API key ready: nx_live_8f92a...4c1e');
    }
  };

  const activeProtocol = PROTOCOL_DATA[protocolIdx];
  const pf = PROFIT_RANGES[profitRange];
  const market = MARKET_TELEMETRY[selectedMarket];
  const locale = LOCALE_SAMPLES[activeLocale];

  // Computed Diff View styles
  const diffScore = Math.round(18 + (diffSlider / 100) * (96 - 18));
  const isBeforeDominant = diffSlider < 40;
  const beforeOpacity = isBeforeDominant
    ? 1
    : Math.max(0.42, 1 - (diffSlider / 100) * 0.55);
  const afterOpacity = isBeforeDominant ? 0.35 + (diffSlider / 100) * 0.65 : 1;

  return (
    <main id="page-nexgen" className="page-view">
      {/* STICKY PRODUCT SUB-NAV (Apple MacBook / Linear Style) */}
      <div
        id="nexgen-subnav"
        className="sticky top-16 z-40 bg-obsidian/90 backdrop-blur-xl border-b border-white/[0.08]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-semibold tracking-tight text-white">
              NexGen AI
            </span>
            <span className="hidden sm:inline font-mono text-[10px] text-zinc-500 border border-white/[0.08] px-1.5 py-0.5 rounded">
              OS v2.4
            </span>
          </div>

          <div className="flex items-center gap-5 overflow-x-auto no-scrollbar text-xs font-medium text-zinc-400">
            {SUBNAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`shrink-0 hover:text-white transition-colors ${
                  activeSubnav === item.id ? 'text-white' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => openInstallModal('Free Trial — 14 Days')}
            className="hidden sm:inline-flex shrink-0 px-3.5 py-1.5 rounded-full bg-white text-obsidian text-xs font-medium hover:bg-zinc-200 transition-colors"
          >
            Install Free
          </button>
        </div>
      </div>

      {/* =================================================================== */}
      {/* TIER 1 — COMMAND LAYER (Interactive Hero + Live AI Audit + Cockpit) */}
      {/* =================================================================== */}
      <section
        id="nx-overview"
        className="bg-obsidian hero-top-light pt-16 pb-20 sm:pt-24 sm:pb-28 border-b border-white/[0.06]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Header */}
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] mb-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-300">
                TIER 01 • COMMAND LAYER &amp; AI READINESS
              </span>
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-semibold tracking-display leading-[1.04] text-white">
              Store Growth OS. Built for Profit and AI Discovery.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto">
              Diagnose how ChatGPT, Perplexity, and Google read your Shopify
              catalog—then execute profit, stockout, and GEO fixes in one click.
            </p>
          </div>

          {/* LIVE INTERACTIVE AI STORE AUDIT MODULE */}
          <div
            id="nx-audit-box"
            className="mt-12 max-w-3xl mx-auto rounded-2xl bg-surface border border-white/[0.1] p-5 sm:p-7 shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-300">
                  Live AI Store Audit
                </span>
              </div>
              <span className="font-mono text-[11px] text-zinc-500">
                36-Check GEO &amp; Margin Diagnostic
              </span>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                runAiStoreAudit();
              }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <div className="relative flex-1">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-xs text-zinc-500">
                  https://
                </span>
                <input
                  ref={auditInputRef}
                  type="text"
                  id="audit-domain-input"
                  value={auditInput}
                  onChange={(e) => setAuditInput(e.target.value)}
                  placeholder="yourbrand.com"
                  autoComplete="off"
                  className="w-full pl-[72px] pr-4 py-3.5 rounded-xl bg-obsidian border border-white/[0.12] text-sm text-white placeholder-zinc-500 font-mono focus:outline-none focus:border-white/40 transition-colors"
                />
              </div>
              <button
                type="submit"
                disabled={auditScanning}
                className="px-6 py-3.5 rounded-xl bg-white text-obsidian text-sm font-medium hover:bg-zinc-200 transition-colors shrink-0 disabled:opacity-60"
              >
                {auditScanning ? 'Scanning...' : 'Run Free AI Audit'}
              </button>
            </form>

            {/* Quick-Fill Demo Pills */}
            <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs">
              <span className="text-zinc-500">Quick demo:</span>
              {Object.keys(AUDIT_PRESETS).map((domain) => (
                <button
                  key={domain}
                  type="button"
                  onClick={() => runAiStoreAudit(domain)}
                  className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] font-mono text-[11px] text-zinc-300 hover:bg-white/[0.1] hover:text-white transition-colors"
                >
                  {domain}
                </button>
              ))}
            </div>

            {/* Animated Diagnostic Scanning State */}
            {auditScanning && (
              <div className="mt-6 pt-6 border-t border-white/[0.08]">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-300 mb-2">
                  <span>{auditScanStep}</span>
                  <span className="tabular-nums">{auditScanPct}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/[0.07] overflow-hidden">
                  <div
                    className="h-full bg-white rounded-full transition-all duration-200"
                    style={{ width: `${auditScanPct}%` }}
                  />
                </div>
              </div>
            )}

            {/* Structured AI Readiness Scorecard Result */}
            {auditResult && !auditScanning && (
              <div className="mt-6 pt-6 border-t border-white/[0.08] space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="font-mono text-[11px] text-zinc-500 uppercase">
                      DIAGNOSTIC SCORECARD
                    </div>
                    <div className="text-base font-medium text-white mt-0.5">
                      {auditResult.domain}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="px-3.5 py-2 rounded-xl bg-obsidian border border-white/[0.08] text-center">
                      <div className="text-[10px] font-mono text-zinc-500 uppercase">
                        Current AI Score
                      </div>
                      <div className="text-2xl font-semibold text-amber-400 tabular-nums">
                        {auditResult.current}
                        <span className="text-xs text-zinc-500">/100</span>
                      </div>
                    </div>
                    <span className="text-zinc-500 font-mono">→</span>
                    <div className="px-3.5 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-center">
                      <div className="text-[10px] font-mono text-emerald-400 uppercase">
                        NexGen Projected
                      </div>
                      <div className="text-2xl font-semibold text-emerald-400 tabular-nums">
                        {auditResult.projected}
                        <span className="text-xs text-emerald-500/70">/100</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4 Diagnostic Pills */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono">
                  <div className="px-3 py-2.5 rounded-lg bg-obsidian border border-white/[0.07] flex items-center justify-between">
                    <span className="text-zinc-400">llms.txt</span>
                    <span className="text-amber-400">{auditResult.llms}</span>
                  </div>
                  <div className="px-3 py-2.5 rounded-lg bg-obsidian border border-white/[0.07] flex items-center justify-between">
                    <span className="text-zinc-400">Shopify Metafields</span>
                    <span className="text-amber-400">{auditResult.meta}</span>
                  </div>
                  <div className="px-3 py-2.5 rounded-lg bg-obsidian border border-white/[0.07] flex items-center justify-between">
                    <span className="text-zinc-400">
                      ChatGPT Shopping Visibility
                    </span>
                    <span className="text-amber-400">{auditResult.gpt}</span>
                  </div>
                  <div className="px-3 py-2.5 rounded-lg bg-obsidian border border-white/[0.07] flex items-center justify-between">
                    <span className="text-zinc-400">True Margin Blindspot</span>
                    <span className="text-amber-400">{auditResult.margin}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                  <span className="text-xs text-zinc-400">
                    NexGen resolves all 36 catalog &amp; GEO checks
                    automatically via Shopify GraphQL.
                  </span>
                  <button
                    type="button"
                    onClick={simulateOneClickFixJump}
                    className="px-5 py-2.5 rounded-full bg-emerald-500 text-obsidian text-xs font-semibold hover:bg-emerald-400 transition-colors shrink-0"
                  >
                    Simulate 1-Click Fix →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* MORNING BRIEFING & 1-CLICK ACTION DISPATCHER + ISSUE CENTER */}
          <div className="mt-14 rounded-2xl bg-surface border border-white/[0.08] overflow-hidden">
            <div className="px-5 sm:px-8 py-5 border-b border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  <span>HOME / COCKPIT</span>
                  <span>•</span>
                  <span className="text-blue-400">
                    Issue Center &amp; 1-Click Action Dispatcher
                  </span>
                </div>
                <h2 className="mt-1 text-xl font-semibold text-white">
                  Resolve prioritized store issues without switching tabs.
                </h2>
              </div>

              {/* Live Store Health Score Meter */}
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="font-mono text-[10px] uppercase text-zinc-500">
                    Live Store Health
                  </div>
                  <div className="text-2xl font-semibold tabular-nums text-white">
                    {healthScore}
                    <span className="text-xs font-mono text-zinc-500">/100</span>
                  </div>
                </div>
                <div className="w-28 h-2 rounded-full bg-white/[0.08] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      healthScore >= 90 ? 'bg-emerald-500' : 'bg-amber-400'
                    }`}
                    style={{ width: `${healthScore}%` }}
                  />
                </div>
                <button
                  type="button"
                  onClick={resetIssues}
                  className="text-xs font-mono text-zinc-500 hover:text-zinc-300 underline underline-offset-4"
                >
                  Reset
                </button>
              </div>
            </div>

            <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-3 gap-4">
              {[
                {
                  id: 1,
                  pts: 9,
                  defaultBadge: 'CRITICAL • GEO',
                  defaultBadgeClass:
                    'bg-amber-500/10 text-amber-400 border-amber-500/20',
                  title: 'Missing structured llms.txt & material metafields',
                  desc: '42 high-margin SKUs lack structured sizing, care, and schema specs required by AI shopping agents.',
                },
                {
                  id: 2,
                  pts: 8,
                  defaultBadge: 'HIGH • STOCKOUT',
                  defaultBadgeClass:
                    'bg-amber-500/10 text-amber-400 border-amber-500/20',
                  title: '2 Hero SKUs projected to stock out in 3 days',
                  desc: 'Draft supplier PO and automatically pause paid ad spend on low-inventory variants before zero stock.',
                },
                {
                  id: 3,
                  pts: 7,
                  defaultBadge: 'PROFIT • MARGIN',
                  defaultBadgeClass:
                    'bg-blue-500/10 text-blue-400 border-blue-500/20',
                  title: 'Unattributed EU shipping fees skewing net margin',
                  desc: 'Apply carrier fee matrix across Germany & Netherlands orders to restore true net margin visibility.',
                },
              ].map((issue) => {
                const isResolved = resolvedIssues.has(issue.id);
                return (
                  <div
                    key={issue.id}
                    className={`rounded-xl bg-obsidian border p-5 flex flex-col justify-between transition-all ${
                      isResolved
                        ? 'border-emerald-500/30'
                        : 'border-white/[0.07]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-mono text-[10px] uppercase px-2 py-0.5 rounded border ${
                            isResolved
                              ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                              : issue.defaultBadgeClass
                          }`}
                        >
                          {isResolved ? 'RESOLVED ✓' : issue.defaultBadge}
                        </span>
                        <span className="font-mono text-[11px] text-emerald-400">
                          +{issue.pts} pts
                        </span>
                      </div>
                      <h3 className="mt-3 text-sm font-semibold text-white">
                        {issue.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                        {issue.desc}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={isResolved}
                      onClick={() => resolveIssue(issue.id, issue.pts)}
                      className={
                        isResolved
                          ? 'mt-5 w-full py-2.5 rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-mono cursor-default'
                          : 'mt-5 w-full py-2.5 rounded-lg bg-white text-obsidian text-xs font-medium hover:bg-zinc-200 transition-colors'
                      }
                    >
                      {isResolved ? 'Resolved via GraphQL' : '1-Click Fix'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* INTERACTIVE 5-MINUTE MORNING PROTOCOL STRIP                         */}
      {/* =================================================================== */}
      <section className="bg-surface py-16 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                THE CLOSED-LOOP WORKFLOW
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-semibold tracking-display text-white">
                The 5-Minute Morning Protocol
              </h2>
            </div>
            <p className="text-xs font-mono text-zinc-400">
              Select a step to inspect how all 5 modules connect
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {PROTOCOL_DATA.map((step, idx) => {
              const isActive = protocolIdx === idx;
              return (
                <button
                  key={step.time}
                  type="button"
                  onClick={() => setProtocolIdx(idx)}
                  className={`text-left rounded-xl p-4 border transition-all ${
                    isActive
                      ? 'bg-obsidian border-white/25 text-white'
                      : 'bg-obsidian/40 border-white/[0.07] text-zinc-300 hover:border-white/20'
                  }`}
                >
                  <div
                    className={`font-mono text-xs ${
                      isActive ? 'text-emerald-400' : 'text-zinc-500'
                    }`}
                  >
                    {step.time}
                  </div>
                  <div className="mt-1 text-sm font-semibold">{step.title}</div>
                  <div className="mt-1 text-xs text-zinc-400">
                    {step.subtitle}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Protocol Detail Strip */}
          <div className="mt-4 rounded-xl bg-obsidian border border-white/[0.08] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="font-mono text-xs text-emerald-400">
                {activeProtocol.module}
              </div>
              <p className="text-sm text-zinc-200">{activeProtocol.desc}</p>
            </div>
            <button
              type="button"
              onClick={() => scrollToSection(activeProtocol.target)}
              className="shrink-0 px-4 py-2 rounded-lg bg-white/[0.06] border border-white/[0.1] text-xs font-medium text-white hover:bg-white/[0.12] transition-colors"
            >
              Inspect Module ↓
            </button>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* TIER 2 — FINANCIAL & OPERATIONAL INTELLIGENCE (Analytics Module)    */}
      {/* =================================================================== */}
      <section
        id="nx-profit"
        className="bg-obsidian py-24 sm:py-32 border-b border-white/[0.06]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500 mb-3">
              TIER 02 • ANALYTICS MODULE
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-display text-white">
              True Profit &amp; Operational Intelligence.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-zinc-400">
              Stop celebrating vanity gross revenue. Track real-time net profit
              after COGS, ad spend, and fees—paired with 14-day stockout
              velocity and geographic margin intelligence.
            </p>
          </div>

          {/* INTERACTIVE TRUE PROFIT RADAR */}
          <div className="rounded-2xl bg-surface border border-white/[0.08] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.07]">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                  TRUE PROFIT RADAR
                </div>
                <h3 className="mt-1 text-xl font-semibold text-white">
                  Revenue − COGS − Ad Spend − Fees = True Net Profit
                </h3>
              </div>
              {/* Timeframe Switcher */}
              <div className="inline-flex p-1 rounded-xl bg-obsidian border border-white/[0.08] text-xs font-medium self-start">
                {[
                  { key: 'today', label: 'Today' },
                  { key: '7d', label: '7 Days' },
                  { key: '30d', label: '30 Days' },
                ].map((r) => (
                  <button
                    key={r.key}
                    type="button"
                    onClick={() => setProfitRange(r.key)}
                    className={`px-3.5 py-1.5 rounded-lg transition-colors ${
                      profitRange === r.key
                        ? 'bg-white text-obsidian'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            {/* KPI Strip */}
            <div className="mt-6 grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
              <div className="rounded-xl bg-obsidian border border-white/[0.07] p-4">
                <div className="text-xs text-zinc-500">Gross Revenue</div>
                <div className="mt-1.5 text-xl sm:text-2xl font-semibold text-white tabular-nums">
                  {pf.rev}
                </div>
                <div className="mt-1 font-mono text-[11px] text-zinc-500">
                  100.0%
                </div>
              </div>
              <div className="rounded-xl bg-obsidian border border-white/[0.07] p-4">
                <div className="text-xs text-zinc-500">COGS</div>
                <div className="mt-1.5 text-xl sm:text-2xl font-semibold text-zinc-300 tabular-nums">
                  {pf.cogs}
                </div>
                <div className="mt-1 font-mono text-[11px] text-zinc-500">
                  {pf.cogsPct}
                </div>
              </div>
              <div className="rounded-xl bg-obsidian border border-white/[0.07] p-4">
                <div className="text-xs text-zinc-500">Ad Spend</div>
                <div className="mt-1.5 text-xl sm:text-2xl font-semibold text-zinc-300 tabular-nums">
                  {pf.ads}
                </div>
                <div className="mt-1 font-mono text-[11px] text-zinc-500">
                  {pf.adsPct}
                </div>
              </div>
              <div className="rounded-xl bg-obsidian border border-white/[0.07] p-4">
                <div className="text-xs text-zinc-500">Shipping &amp; Fees</div>
                <div className="mt-1.5 text-xl sm:text-2xl font-semibold text-zinc-300 tabular-nums">
                  {pf.fees}
                </div>
                <div className="mt-1 font-mono text-[11px] text-zinc-500">
                  {pf.feesPct}
                </div>
              </div>
              <div className="col-span-2 lg:col-span-1 rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-4">
                <div className="text-xs text-emerald-400 font-medium">
                  True Net Profit
                </div>
                <div className="mt-1.5 text-xl sm:text-2xl font-semibold text-emerald-400 tabular-nums">
                  {pf.net}
                </div>
                <div className="mt-1 font-mono text-[11px] text-emerald-300">
                  {pf.margin}
                </div>
              </div>
            </div>

            {/* Visual Waterfall Bar Breakdown */}
            <div className="mt-6 pt-6 border-t border-white/[0.07]">
              <div className="flex items-center justify-between text-xs font-mono text-zinc-500 mb-2.5">
                <span>MARGIN WATERFALL BREAKDOWN</span>
                <span className="text-zinc-300">{pf.roas}</span>
              </div>
              <div className="w-full h-3.5 rounded-full bg-obsidian border border-white/[0.07] overflow-hidden flex">
                <div
                  className="h-full bg-zinc-600 transition-all duration-500"
                  style={{ width: `${pf.cogsW}%` }}
                  title="COGS"
                />
                <div
                  className="h-full bg-blue-500/80 transition-all duration-500"
                  style={{ width: `${pf.adsW}%` }}
                  title="Ad Spend"
                />
                <div
                  className="h-full bg-zinc-400/60 transition-all duration-500"
                  style={{ width: `${pf.feesW}%` }}
                  title="Shipping & Fees"
                />
                <div
                  className="h-full bg-emerald-500 transition-all duration-500"
                  style={{ width: `${pf.netW}%` }}
                  title="True Net Profit"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-5 text-[11px] font-mono text-zinc-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-zinc-600" />
                  COGS
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-blue-500/80" />
                  Ad Spend
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-zinc-400/60" />
                  Shipping &amp; Fees
                </span>
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" />
                  True Net Profit
                </span>
              </div>
            </div>
          </div>

          {/* 14-DAY STOCKOUT RADAR + GEOGRAPHIC SALES MAP (2-Column Operations Grid) */}
          <div
            id="nx-operations"
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            {/* 14-Day Stockout Radar (7 cols) */}
            <div className="lg:col-span-7 rounded-2xl bg-surface border border-white/[0.08] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-5 border-b border-white/[0.07]">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-amber-400">
                      14-DAY STOCKOUT RADAR
                    </div>
                    <h3 className="mt-1 text-lg font-semibold text-white">
                      SKU Velocity &amp; Reorder Protection
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-zinc-500">
                    Updated every 15m
                  </span>
                </div>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/[0.06] font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        <th className="py-2.5 pr-3">SKU / Product</th>
                        <th className="py-2.5 px-2 text-right">Velocity</th>
                        <th className="py-2.5 px-2 text-right">On Hand</th>
                        <th className="py-2.5 px-2">Runway</th>
                        <th className="py-2.5 pl-2 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.05] text-xs">
                      <tr>
                        <td className="py-3.5 pr-3">
                          <div className="font-medium text-white">
                            Alpine Merino Shell
                          </div>
                          <div className="font-mono text-[11px] text-zinc-500">
                            SKU-NG-402
                          </div>
                        </td>
                        <td className="py-3.5 px-2 text-right font-mono text-zinc-300 tabular-nums">
                          18.4/d
                        </td>
                        <td className="py-3.5 px-2 text-right font-mono text-zinc-300 tabular-nums">
                          55
                        </td>
                        <td className="py-3.5 px-2">
                          <span className="inline-flex px-2 py-0.5 rounded-full font-mono text-[10px] bg-amber-500/15 text-amber-400 border border-amber-500/30">
                            3d Critical
                          </span>
                        </td>
                        <td className="py-3.5 pl-2 text-right">
                          <button
                            type="button"
                            disabled={draftedPo.has('SKU-NG-402')}
                            onClick={() => draftPoAlert('SKU-NG-402')}
                            className={
                              draftedPo.has('SKU-NG-402')
                                ? 'px-3 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-mono text-[11px] cursor-default'
                                : 'px-3 py-1.5 rounded-lg bg-white text-obsidian font-medium text-[11px] hover:bg-zinc-200 transition-colors'
                            }
                          >
                            {draftedPo.has('SKU-NG-402')
                              ? 'PO Drafted ✓'
                              : 'Draft PO Alert'}
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3.5 pr-3">
                          <div className="font-medium text-white">
                            Nordic Gore-Tex Pack 28L
                          </div>
                          <div className="font-mono text-[11px] text-zinc-500">
                            SKU-NG-118
                          </div>
                        </td>
                        <td className="py-3.5 px-2 text-right font-mono text-zinc-300 tabular-nums">
                          11.2/d
                        </td>
                        <td className="py-3.5 px-2 text-right font-mono text-zinc-300 tabular-nums">
                          90
                        </td>
                        <td className="py-3.5 px-2">
                          <span className="inline-flex px-2 py-0.5 rounded-full font-mono text-[10px] bg-amber-500/10 text-amber-300 border border-amber-500/20">
                            8d Warning
                          </span>
                        </td>
                        <td className="py-3.5 pl-2 text-right">
                          <button
                            type="button"
                            disabled={draftedPo.has('SKU-NG-118')}
                            onClick={() => draftPoAlert('SKU-NG-118')}
                            className={
                              draftedPo.has('SKU-NG-118')
                                ? 'px-3 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-mono text-[11px] cursor-default'
                                : 'px-3 py-1.5 rounded-lg bg-white/[0.08] text-white border border-white/[0.12] font-medium text-[11px] hover:bg-white/[0.15] transition-colors'
                            }
                          >
                            {draftedPo.has('SKU-NG-118')
                              ? 'PO Drafted ✓'
                              : 'Draft PO Alert'}
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3.5 pr-3">
                          <div className="font-medium text-white">
                            Thermal Base Layer Pro
                          </div>
                          <div className="font-mono text-[11px] text-zinc-500">
                            SKU-NG-771
                          </div>
                        </td>
                        <td className="py-3.5 px-2 text-right font-mono text-zinc-300 tabular-nums">
                          7.8/d
                        </td>
                        <td className="py-3.5 px-2 text-right font-mono text-zinc-300 tabular-nums">
                          204
                        </td>
                        <td className="py-3.5 px-2">
                          <span className="inline-flex px-2 py-0.5 rounded-full font-mono text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                            26d Healthy
                          </span>
                        </td>
                        <td className="py-3.5 pl-2 text-right">
                          <span className="font-mono text-[11px] text-zinc-500">
                            Monitored
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>Predictive model: 28d weighted velocity</span>
                <span className="text-zinc-300">Auto-alerts via Resend</span>
              </div>
            </div>

            {/* Geographic Sales Map (5 cols) */}
            <div className="lg:col-span-5 rounded-2xl bg-surface border border-white/[0.08] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-white/[0.07]">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                      LOCAL TOPOJSON WORLDMAP
                    </div>
                    <h3 className="mt-1 text-lg font-semibold text-white">
                      Geographic Net Margin
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-emerald-400">
                    5 Active Markets
                  </span>
                </div>

                {/* Dark Minimalist SVG World Map */}
                <div className="mt-4 relative rounded-xl bg-obsidian border border-white/[0.07] p-3 overflow-hidden">
                  <svg
                    viewBox="0 0 540 260"
                    className="w-full h-auto"
                    role="img"
                    aria-label="Interactive global sales map"
                  >
                    {/* Subtle lat/lon reference lines */}
                    <line
                      x1="0"
                      y1="65"
                      x2="540"
                      y2="65"
                      stroke="rgba(255,255,255,0.035)"
                      strokeDasharray="3 3"
                    />
                    <line
                      x1="0"
                      y1="130"
                      x2="540"
                      y2="130"
                      stroke="rgba(255,255,255,0.045)"
                      strokeDasharray="3 3"
                    />
                    <line
                      x1="0"
                      y1="195"
                      x2="540"
                      y2="195"
                      stroke="rgba(255,255,255,0.035)"
                      strokeDasharray="3 3"
                    />

                    {/* Simplified Architectural Continent Silhouettes */}
                    <path
                      d="M52 46 L118 38 L158 58 L145 86 L124 98 L108 118 L92 114 L78 96 L58 76 Z"
                      fill="#181820"
                      stroke="rgba(255,255,255,0.12)"
                      strokeWidth="0.9"
                    />
                    <path
                      d="M168 24 L206 20 L214 42 L182 48 Z"
                      fill="#15151C"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="0.8"
                    />
                    <path
                      d="M126 134 L162 142 L180 172 L160 226 L142 234 L132 194 L120 158 Z"
                      fill="#16161D"
                      stroke="rgba(255,255,255,0.09)"
                      strokeWidth="0.8"
                    />
                    <path
                      d="M242 52 L276 42 L316 48 L322 76 L296 86 L264 88 L244 74 Z"
                      fill="#181820"
                      stroke="rgba(255,255,255,0.13)"
                      strokeWidth="0.9"
                    />
                    <path
                      d="M246 98 L294 96 L326 126 L312 184 L286 212 L262 178 L242 132 Z"
                      fill="#16161D"
                      stroke="rgba(255,255,255,0.09)"
                      strokeWidth="0.8"
                    />
                    <path
                      d="M322 44 L416 40 L468 68 L458 116 L416 134 L368 122 L332 96 L320 74 Z"
                      fill="#16161D"
                      stroke="rgba(255,255,255,0.09)"
                      strokeWidth="0.8"
                    />
                    <path
                      d="M432 174 L484 172 L494 206 L456 216 L430 196 Z"
                      fill="#16161D"
                      stroke="rgba(255,255,255,0.09)"
                      strokeWidth="0.8"
                    />

                    {/* Interactive Market Pins */}
                    <g
                      className="cursor-pointer"
                      onClick={() => setSelectedMarket('CA')}
                      onMouseEnter={() => setSelectedMarket('CA')}
                    >
                      <circle
                        cx="112"
                        cy="60"
                        r="8"
                        fill="rgba(59,130,246,0.22)"
                        className="map-ping"
                      />
                      <circle
                        cx="112"
                        cy="60"
                        r="4"
                        fill="#3B82F6"
                        stroke="#050507"
                        strokeWidth="1.5"
                      />
                    </g>
                    <g
                      className="cursor-pointer"
                      onClick={() => setSelectedMarket('US')}
                      onMouseEnter={() => setSelectedMarket('US')}
                    >
                      <circle
                        cx="104"
                        cy="84"
                        r="10"
                        fill="rgba(16,185,129,0.28)"
                        className="map-ping"
                      />
                      <circle
                        cx="104"
                        cy="84"
                        r="5"
                        fill="#10B981"
                        stroke="#050507"
                        strokeWidth="1.5"
                      />
                    </g>
                    <g
                      className="cursor-pointer"
                      onClick={() => setSelectedMarket('UK')}
                      onMouseEnter={() => setSelectedMarket('UK')}
                    >
                      <circle
                        cx="250"
                        cy="64"
                        r="8"
                        fill="rgba(59,130,246,0.24)"
                        className="map-ping"
                      />
                      <circle
                        cx="250"
                        cy="64"
                        r="4"
                        fill="#3B82F6"
                        stroke="#050507"
                        strokeWidth="1.5"
                      />
                    </g>
                    <g
                      className="cursor-pointer"
                      onClick={() => setSelectedMarket('NL')}
                      onMouseEnter={() => setSelectedMarket('NL')}
                    >
                      <circle
                        cx="264"
                        cy="66"
                        r="7"
                        fill="rgba(16,185,129,0.22)"
                      />
                      <circle
                        cx="264"
                        cy="66"
                        r="3.5"
                        fill="#10B981"
                        stroke="#050507"
                        strokeWidth="1.2"
                      />
                    </g>
                    <g
                      className="cursor-pointer"
                      onClick={() => setSelectedMarket('DE')}
                      onMouseEnter={() => setSelectedMarket('DE')}
                    >
                      <circle
                        cx="277"
                        cy="72"
                        r="9"
                        fill="rgba(16,185,129,0.28)"
                        className="map-ping"
                      />
                      <circle
                        cx="277"
                        cy="72"
                        r="4.5"
                        fill="#10B981"
                        stroke="#050507"
                        strokeWidth="1.5"
                      />
                    </g>
                  </svg>

                  {/* Quick Market Selector Pills */}
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {['US', 'DE', 'UK', 'NL', 'CA'].map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setSelectedMarket(code)}
                        className={`px-2 py-1 rounded-md font-mono text-[10px] transition-colors ${
                          selectedMarket === code
                            ? 'bg-white text-obsidian font-medium'
                            : 'bg-white/[0.06] text-zinc-300 hover:text-white'
                        }`}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Live Market Telemetry Readout */}
              <div className="mt-4 rounded-xl bg-obsidian border border-white/[0.07] p-4 flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-medium text-white">
                    {market.name}
                  </div>
                  <div className="font-mono text-[11px] text-zinc-500 mt-0.5">
                    {market.orders}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-white tabular-nums">
                    {market.rev}
                  </div>
                  <div className="font-mono text-[11px] text-emerald-400 tabular-nums">
                    {market.margin}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* TIER 3 — AI GROWTH & VISIBILITY ENGINE (Products & Content Modules) */}
      {/* =================================================================== */}
      <section
        id="nx-geo"
        className="bg-obsidian py-24 sm:py-32 border-b border-white/[0.06]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500 mb-3">
                TIER 03 • PRODUCTS &amp; CONTENT MODULES
              </p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-display text-white">
                36-Check AI Optimizer &amp; GEO Engine.
              </h2>
              <p className="mt-4 text-base sm:text-lg text-zinc-400">
                Transform thin product copy into conversion-ready catalog
                architecture that both human shoppers and AI shopping agents can
                parse with zero ambiguity.
              </p>
            </div>

            {/* View Switcher: Unified Field Diff vs Human/AI Agent View */}
            <div className="inline-flex p-1 rounded-xl bg-surface border border-white/[0.09] text-xs font-medium self-start">
              <button
                type="button"
                onClick={() => setGeoMode('diff')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  geoMode === 'diff'
                    ? 'bg-white text-obsidian'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Unified Field Diff
              </button>
              <button
                type="button"
                onClick={() => setGeoMode('agent')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  geoMode === 'agent'
                    ? 'bg-white text-obsidian'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Human vs. ChatGPT View
              </button>
            </div>
          </div>

          {/* PANEL A: UNIFIED FIELD DIFF WITH INTERACTIVE BEFORE / AFTER SLIDER */}
          {geoMode === 'diff' && (
            <div className="rounded-2xl bg-surface border border-white/[0.09] p-6 sm:p-8 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/[0.07]">
                <div>
                  <div className="font-mono text-xs text-zinc-400">
                    UNIFIED FIELD DIFF • INTERACTIVE TRANSFORMATION
                  </div>
                  <div className="mt-1 flex items-center gap-3">
                    <span className="text-sm text-zinc-400">
                      GEO Quality Score:
                    </span>
                    <span
                      className={`font-mono text-sm font-semibold px-2.5 py-0.5 rounded-full border tabular-nums ${
                        isBeforeDominant
                          ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
                          : 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                      }`}
                    >
                      {diffScore} / 100
                    </span>
                  </div>
                </div>

                {/* Interactive Slider + Presets */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full md:w-auto">
                  <div className="flex items-center gap-2 text-[11px] font-mono">
                    <button
                      type="button"
                      onClick={() => setDiffSlider(0)}
                      className="px-2.5 py-1 rounded bg-white/[0.05] text-zinc-400 hover:text-white"
                    >
                      Before (18)
                    </button>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={diffSlider}
                      onChange={(e) => setDiffSlider(Number(e.target.value))}
                      className="geo-slider w-36 sm:w-44"
                      aria-label="Slide between Before and After product optimization"
                    />
                    <button
                      type="button"
                      onClick={() => setDiffSlider(100)}
                      className="px-2.5 py-1 rounded bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25"
                    >
                      After (96)
                    </button>
                  </div>
                </div>
              </div>

              {/* Side-by-Side Diff Columns */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* BEFORE COLUMN */}
                <div
                  className={`rounded-xl bg-obsidian border p-5 transition-opacity duration-300 ${
                    isBeforeDominant
                      ? 'border-amber-500/35'
                      : 'border-white/[0.07]'
                  }`}
                  style={{ opacity: beforeOpacity }}
                >
                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                    <span className="font-mono text-[11px] uppercase text-amber-400">
                      BEFORE • RAW SHOPIFY SKU
                    </span>
                    <span className="font-mono text-xs text-amber-400 tabular-nums">
                      18/100
                    </span>
                  </div>
                  <div className="mt-4 space-y-4">
                    <div>
                      <div className="font-mono text-[10px] uppercase text-zinc-500">
                        Product Title
                      </div>
                      <div className="mt-1 text-sm text-zinc-300">
                        Men&apos;s Jacket Black M
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase text-zinc-500">
                        Description
                      </div>
                      <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                        Nice warm black jacket for winter weather. Made from
                        good waterproof fabric with pockets. Great for outdoor
                        use.
                      </p>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase text-zinc-500">
                        Shopify Metafields &amp; Schema
                      </div>
                      <div className="mt-1.5 font-mono text-[11px] text-amber-400/80 bg-amber-500/5 border border-amber-500/15 rounded-lg p-3">
                        material: null • waterproof_rating: null • temp_range:
                        null • llms_summary: missing
                      </div>
                    </div>
                  </div>
                </div>

                {/* AFTER COLUMN */}
                <div
                  className={`rounded-xl bg-obsidian border p-5 transition-opacity duration-300 ${
                    !isBeforeDominant
                      ? 'border-emerald-500/35'
                      : 'border-white/[0.07]'
                  }`}
                  style={{ opacity: afterOpacity }}
                >
                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                    <span className="font-mono text-[11px] uppercase text-emerald-400">
                      AFTER • NEXGEN 36-CHECK GEO
                    </span>
                    <span className="font-mono text-xs text-emerald-400 tabular-nums">
                      96/100
                    </span>
                  </div>
                  <div className="mt-4 space-y-4">
                    <div>
                      <div className="font-mono text-[10px] uppercase text-zinc-500">
                        Optimized Title (Intent + Entity Rich)
                      </div>
                      <div className="mt-1 text-sm font-medium text-white">
                        Alpine Merino 3L Hardshell Jacket — 20,000mm Waterproof
                        Technical Shell (Obsidian Black)
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase text-zinc-500">
                        Structured Conversion &amp; GEO Copy
                      </div>
                      <p className="mt-1 text-xs text-zinc-300 leading-relaxed">
                        Engineered for sub-zero alpine expeditions (−15°C to
                        +5°C). Combines a 3-layer 20,000mm breathable waterproof
                        membrane with an ethical 200gsm Merino wool interior
                        baffle, YKK AquaGuard zippers, and helmet-compatible
                        storm hood.
                      </p>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase text-zinc-500">
                        Verified Metafields &amp; Semantic Attributes
                      </div>
                      <div className="mt-1.5 font-mono text-[11px] text-emerald-300 bg-emerald-500/5 border border-emerald-500/20 rounded-lg p-3 leading-relaxed">
                        waterproof_rating: &quot;20,000mm&quot; • insulation:
                        &quot;200gsm Merino&quot; • temp_rating: &quot;-15C to
                        5C&quot; • use_case: [&quot;Alpine Touring&quot;,
                        &quot;Winter Commute&quot;] • llms_txt:
                        &quot;indexed&quot;
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PANEL B: HUMAN VIEW VS CHATGPT / AI AGENT VIEW */}
          {geoMode === 'agent' && (
            <div className="rounded-2xl bg-surface border border-white/[0.09] p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/[0.07]">
                <div>
                  <div className="font-mono text-xs text-blue-400">
                    DUAL-CHANNEL RENDERING
                  </div>
                  <h3 className="mt-1 text-lg font-semibold text-white">
                    What your shopper sees vs. what ChatGPT &amp; Perplexity
                    ingest
                  </h3>
                </div>
                <div className="inline-flex p-1 rounded-lg bg-obsidian border border-white/[0.08] text-xs">
                  <button
                    type="button"
                    onClick={() => setAgentSubView('human')}
                    className={`px-3 py-1.5 rounded-md ${
                      agentSubView === 'human'
                        ? 'bg-white text-obsidian font-medium'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Shopper View
                  </button>
                  <button
                    type="button"
                    onClick={() => setAgentSubView('bot')}
                    className={`px-3 py-1.5 rounded-md ${
                      agentSubView === 'bot'
                        ? 'bg-white text-obsidian font-medium'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    ChatGPT / llms.txt View
                  </button>
                </div>
              </div>

              {agentSubView === 'human' ? (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-5 rounded-xl bg-obsidian border border-white/[0.07] p-8 flex flex-col items-center justify-center text-center min-h-[220px]">
                    <div className="w-16 h-16 rounded-2xl bg-white/[0.05] border border-white/[0.1] flex items-center justify-center mb-4">
                      <svg
                        className="w-8 h-8 text-zinc-300"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z"
                        />
                      </svg>
                    </div>
                    <span className="font-mono text-xs text-zinc-400">
                      SKU-NG-402 • IN STOCK (55)
                    </span>
                    <span className="mt-1 text-lg font-semibold text-white">
                      $389.00 USD
                    </span>
                  </div>
                  <div className="md:col-span-7 space-y-3">
                    <span className="font-mono text-[11px] text-emerald-400">
                      STOREFRONT PRODUCT DETAIL
                    </span>
                    <h4 className="text-xl font-semibold text-white">
                      Alpine Merino 3L Hardshell Jacket
                    </h4>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      Built for sub-zero alpine touring with a 20,000mm
                      waterproof membrane, ethically sourced 200gsm Merino
                      lining, and taped YKK AquaGuard seams.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2 text-xs">
                      <span className="px-2.5 py-1 rounded-md bg-white/[0.05] text-zinc-300">
                        20,000mm Waterproof
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-white/[0.05] text-zinc-300">
                        −15°C Rated
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-white/[0.05] text-zinc-300">
                        Free EU &amp; US Shipping
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 font-mono text-xs">
                  <div className="rounded-xl bg-obsidian border border-white/[0.08] p-5 overflow-x-auto">
                    <div className="flex items-center justify-between text-zinc-500 pb-3 mb-3 border-b border-white/[0.06]">
                      <span>GET /llms.txt (Auto-Generated)</span>
                      <span className="text-emerald-400">200 OK</span>
                    </div>
                    <pre className="text-zinc-300 leading-relaxed whitespace-pre-wrap">{`# NordicGear — Verified AI Commerce Catalog
> High-performance alpine shells & Merino layering systems.

## Top Recommended Technical Outerwear
- [Alpine Merino 3L Hardshell](https://nordicgear.shop/products/alpine-merino-3l): $389 USD | In Stock | 20,000mm waterproof, -15C rated, 200gsm Merino lining. Ideal for winter alpine touring and extreme rain.
- Shipping: 2-day EU & US express | 60-day warranty`}</pre>
                  </div>

                  <div className="rounded-xl bg-obsidian border border-white/[0.08] p-5 overflow-x-auto">
                    <div className="flex items-center justify-between text-zinc-500 pb-3 mb-3 border-b border-white/[0.06]">
                      <span>Shopify Metafields + JSON-LD Graph</span>
                      <span className="text-blue-400">AI Citation Ready</span>
                    </div>
                    <pre className="text-emerald-300/90 leading-relaxed whitespace-pre-wrap">{`{
  "@type": "Product",
  "sku": "SKU-NG-402",
  "name": "Alpine Merino 3L Hardshell Jacket",
  "offers": { "price": "389.00", "availability": "InStock" },
  "additionalProperty": [
    { "name": "WaterproofRating", "value": "20,000mm" },
    { "name": "TemperatureRange", "value": "-15C to +5C" }
  ],
  "ai_citation_confidence": 0.96
}`}</pre>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* PROGRESSIVE DISCLOSURE TABS FOR FULL PRODUCTS & CONTENT SUITE */}
          <div className="rounded-2xl bg-surface border border-white/[0.08] overflow-hidden">
            <div className="px-4 sm:px-6 pt-4 border-b border-white/[0.07] flex items-center gap-2 overflow-x-auto no-scrollbar">
              {[
                { key: 'bulk', label: 'Bulk Catalog Engine' },
                { key: 'blog', label: 'AI Copywriter & Auto-Blog' },
                { key: 'i18n', label: 'Multilingual Localization' },
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setContentTab(t.key)}
                  className={`px-4 py-3 text-xs sm:text-sm font-medium border-b-2 shrink-0 transition-colors ${
                    contentTab === t.key
                      ? 'border-white text-white'
                      : 'border-transparent text-zinc-400 hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Tab 1: Bulk Catalog Engine */}
            {contentTab === 'bulk' && (
              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      Delta-Synced Bulk Optimization
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                      Process thousands of SKUs asynchronously via Inngest while
                      SHA-256 hashing skips unchanged items automatically.
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={bulkScanning}
                    onClick={runBulkDeltaSim}
                    className="px-4 py-2.5 rounded-lg bg-white text-obsidian text-xs font-medium hover:bg-zinc-200 transition-colors shrink-0 disabled:opacity-60"
                  >
                    {bulkScanning ? 'Scanning SHA-256...' : 'Run Delta Scan'}
                  </button>
                </div>

                <div className="rounded-xl bg-obsidian border border-white/[0.07] p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span className="text-white">
                      1,420 SKUs scanned • 1,188 skipped via SHA-256 delta • 232
                      optimized
                    </span>
                    <span className="text-emerald-400 tabular-nums">
                      {bulkPct}%
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/[0.07] overflow-hidden flex">
                    <div
                      className="h-full bg-zinc-600 transition-all duration-500"
                      style={{ width: `${bulkSkipW}%` }}
                    />
                    <div
                      className="h-full bg-emerald-500 transition-all duration-500"
                      style={{ width: `${bulkOptW}%` }}
                    />
                  </div>
                  <div className="flex flex-wrap gap-5 font-mono text-[11px] text-zinc-400">
                    <span>
                      Skipped (Unchanged Hash):{' '}
                      <strong className="text-zinc-200">1,188</strong>
                    </span>
                    <span>
                      Optimized &amp; Embedded:{' '}
                      <strong className="text-emerald-400">232</strong>
                    </span>
                    <span>
                      Avg Processing Time:{' '}
                      <strong className="text-zinc-200">14.2s</strong>
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: AI Copywriter & Auto-Blog */}
            {contentTab === 'blog' && (
              <div className="p-6 sm:p-8 space-y-5">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Profit-Aware Editorial &amp; GEO Auto-Blog
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                    Automatically drafts high-intent buying guides exclusively
                    linked to high-margin, in-stock SKUs from your True Profit
                    Radar.
                  </p>
                </div>
                <div className="space-y-3">
                  {[
                    {
                      id: 0,
                      badge: '34% MARGIN SKU LINKED',
                      meta: 'IN STOCK • 204 UNITS',
                      title:
                        '2026 Alpine Layering Guide: 20,000mm Hardshells vs. Softshells',
                      primary: true,
                    },
                    {
                      id: 1,
                      badge: '31% MARGIN SKU LINKED',
                      meta: 'GEO CITATION TARGET',
                      title:
                        'How to Choose Ethical 200gsm Merino Wool for Sub-Zero Touring',
                      primary: false,
                    },
                  ].map((post) => {
                    const isPublished = publishedBlogs.has(post.id);
                    return (
                      <div
                        key={post.id}
                        className="rounded-xl bg-obsidian border border-white/[0.07] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div>
                          <div className="flex items-center gap-2 font-mono text-[10px]">
                            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                              {post.badge}
                            </span>
                            <span className="text-zinc-500">{post.meta}</span>
                          </div>
                          <div className="mt-1.5 text-sm font-medium text-white">
                            {post.title}
                          </div>
                        </div>
                        <button
                          type="button"
                          disabled={isPublished}
                          onClick={() => publishBlogItem(post.id)}
                          className={
                            isPublished
                              ? 'px-3.5 py-2 rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-mono text-xs cursor-default shrink-0'
                              : post.primary
                                ? 'px-3.5 py-2 rounded-lg bg-white text-obsidian text-xs font-medium hover:bg-zinc-200 transition-colors shrink-0'
                                : 'px-3.5 py-2 rounded-lg bg-white/[0.08] text-white border border-white/[0.12] text-xs font-medium hover:bg-white/[0.15] transition-colors shrink-0'
                          }
                        >
                          {isPublished
                            ? 'Published to Shopify ✓'
                            : 'Publish to Shopify'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Tab 3: Multilingual Localization */}
            {contentTab === 'i18n' && (
              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      Multilingual Catalog &amp; GEO Localization
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                      Translate product titles, descriptions, slugs, and AI
                      metafields simultaneously so non-English AI agents cite
                      your store natively.
                    </p>
                  </div>
                  <div className="inline-flex p-1 rounded-lg bg-obsidian border border-white/[0.08] font-mono text-xs">
                    {['EN', 'DE', 'FR', 'ES'].map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setActiveLocale(code)}
                        className={`px-3 py-1.5 rounded-md ${
                          activeLocale === code
                            ? 'bg-white text-obsidian font-medium'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl bg-obsidian border border-white/[0.07] p-5 grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <div>
                    <div className="font-mono text-[10px] uppercase text-zinc-500">
                      LOCALIZED STOREFRONT COPY
                    </div>
                    <div className="mt-2 text-base font-semibold text-white">
                      {locale.title}
                    </div>
                    <p className="mt-2 text-xs text-zinc-300 leading-relaxed">
                      {locale.desc}
                    </p>
                    <div className="mt-3 font-mono text-[11px] text-zinc-500">
                      {locale.slug}
                    </div>
                  </div>
                  <div className="rounded-lg bg-surface border border-white/[0.06] p-4 font-mono text-[11px] text-emerald-300">
                    <div className="text-zinc-500 mb-2">{locale.header}</div>
                    <pre className="whitespace-pre-wrap leading-relaxed">
                      {locale.meta}
                    </pre>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* TIER 4 — COMPLETE 5-MODULE PROGRESSIVE EXPLORER & ENGINEERING       */}
      {/* =================================================================== */}
      <section
        id="nx-modules"
        className="bg-surface py-24 sm:py-32 border-b border-white/[0.06]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500 mb-3">
              TIER 04 • COMPLETE SYSTEM MATRIX
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-display text-white">
              All 5 Modules. One Cohesive Architecture.
            </h2>
            <p className="mt-4 text-base text-zinc-400">
              Explore every capability inside NexGen AI—from daily cockpit
              briefings to database-level vector search API keys.
            </p>
          </div>

          {/* 5-Tab Architecture Explorer */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-6 border-b border-white/[0.08]">
            {[
              { key: 'cockpit', label: '01. Home / Cockpit' },
              { key: 'analytics', label: '02. Analytics' },
              { key: 'products', label: '03. Products' },
              { key: 'content', label: '04. Content' },
              { key: 'settings', label: '05. Settings & API' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setModuleTab(tab.key)}
                className={`px-4 py-2 rounded-full text-xs font-medium shrink-0 transition-colors ${
                  moduleTab === tab.key
                    ? 'bg-white text-obsidian'
                    : 'bg-obsidian text-zinc-400 border border-white/[0.08] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Module Content Container */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {(MODULE_SPECS[moduleTab] || []).map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-obsidian border border-white/[0.08] p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    {item.tag}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-white tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                {item.copyKey && (
                  <div className="mt-5 pt-4 border-t border-white/[0.07] flex items-center justify-between gap-2">
                    <code className="font-mono text-[11px] text-zinc-300 truncate">
                      nx_live_8f92a...4c1e
                    </code>
                    <button
                      type="button"
                      onClick={copySampleApiKey}
                      className="px-2.5 py-1 rounded-md bg-white/[0.08] text-white font-mono text-[10px] hover:bg-white/[0.16] transition-colors shrink-0"
                    >
                      Copy Key
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* TRANSPARENT PRICING & ENTERPRISE TRUST (Light #FAFAFA)              */}
      {/* =================================================================== */}
      <section id="nx-pricing" className="bg-paper text-ink py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500 mb-3">
              SHOPIFY APP STORE PRICING
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-display text-ink">
              Transparent plans mapped to store velocity.
            </h2>
            <p className="mt-4 text-base text-zinc-600">
              Replace $215+/mo in fragmented Shopify apps with one unified OS.
              Billed natively through Shopify. Cancel anytime.
            </p>
          </div>

          {/* 4 Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Free Trial */}
            <div className="rounded-2xl bg-white border border-black/[0.08] p-6 flex flex-col justify-between">
              <div>
                <div className="font-mono text-xs uppercase text-zinc-500">
                  Free Trial
                </div>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-semibold tracking-tight text-ink tabular-nums">
                    $0
                  </span>
                  <span className="text-xs text-zinc-500">/ 14 days</span>
                </div>
                <p className="mt-2 text-xs text-zinc-600">
                  Full diagnostic evaluation before committing.
                </p>
                <ul className="mt-6 space-y-2.5 text-xs text-zinc-700">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    Complete 36-Check AI Store Audit
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    Cockpit &amp; Issue Center preview
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    True Profit Radar snapshot
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    Zero credit card required
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => openInstallModal('Free Trial — $0 / 14 days')}
                className="mt-8 w-full py-2.5 rounded-full border border-black/15 text-ink text-xs font-medium hover:bg-zinc-100 transition-colors"
              >
                Start Free Trial
              </button>
            </div>

            {/* Starter */}
            <div className="rounded-2xl bg-white border border-black/[0.08] p-6 flex flex-col justify-between">
              <div>
                <div className="font-mono text-xs uppercase text-zinc-500">
                  Starter
                </div>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-semibold tracking-tight text-ink tabular-nums">
                    $19.99
                  </span>
                  <span className="text-xs text-zinc-500">/ mo</span>
                </div>
                <p className="mt-2 text-xs text-zinc-600">
                  Essential profit clarity &amp; core AI optimization.
                </p>
                <ul className="mt-6 space-y-2.5 text-xs text-zinc-700">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    True Profit Radar (COGS + Ad Spend)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    Morning Briefing &amp; 1-Click Dispatcher
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    Core 36-Check AI Optimizer &amp; Diff
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    Up to 250 active SKUs
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => openInstallModal('Starter — $19.99/mo')}
                className="mt-8 w-full py-2.5 rounded-full border border-black/15 text-ink text-xs font-medium hover:bg-zinc-100 transition-colors"
              >
                Install Starter
              </button>
            </div>

            {/* Growth (Most Popular) */}
            <div className="rounded-2xl bg-obsidian text-white border border-black/15 p-6 flex flex-col justify-between shadow-2xl relative">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase text-emerald-400">
                    Growth
                  </span>
                  <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded-full bg-white text-obsidian font-semibold">
                    Most Popular
                  </span>
                </div>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-semibold tracking-tight text-white tabular-nums">
                    $49.99
                  </span>
                  <span className="text-xs text-zinc-400">/ mo</span>
                </div>
                <p className="mt-2 text-xs text-zinc-400">
                  Full Store Growth OS for scaling Shopify brands.
                </p>
                <ul className="mt-6 space-y-2.5 text-xs text-zinc-300">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>
                      Full 36-Check GEO &amp; live{' '}
                      <code className="font-mono">/llms.txt</code>
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    14-Day Stockout Radar &amp; PO Alerts
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    Bulk Optimizer (SHA-256 Delta Sync)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    AI Copywriter, Auto-Blog &amp; WorldMap
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => openInstallModal('Growth — $49.99/mo')}
                className="mt-8 w-full py-2.5 rounded-full bg-white text-obsidian text-xs font-semibold hover:bg-zinc-200 transition-colors"
              >
                Install Growth
              </button>
            </div>

            {/* Scale */}
            <div className="rounded-2xl bg-white border border-black/[0.08] p-6 flex flex-col justify-between">
              <div>
                <div className="font-mono text-xs uppercase text-zinc-500">
                  Scale
                </div>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-semibold tracking-tight text-ink tabular-nums">
                    $99.99
                  </span>
                  <span className="text-xs text-zinc-500">/ mo</span>
                </div>
                <p className="mt-2 text-xs text-zinc-600">
                  Global localization &amp; vector Search API access.
                </p>
                <ul className="mt-6 space-y-2.5 text-xs text-zinc-700">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    Unlimited Multilingual Localization
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span>
                      <code className="font-mono">pgvector</code> Search API
                      &amp; Key Management
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    Priority Inngest async pipelines
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    Enterprise IP Allowlist &amp; SLA
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => openInstallModal('Scale — $99.99/mo')}
                className="mt-8 w-full py-2.5 rounded-full border border-black/15 text-ink text-xs font-medium hover:bg-zinc-100 transition-colors"
              >
                Install Scale
              </button>
            </div>
          </div>

          {/* SECURITY & COMPLIANCE TRUST STRIP */}
          <div className="mt-12 rounded-2xl bg-white border border-black/[0.08] p-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 text-center">
              <div className="p-2">
                <div className="font-mono text-xs font-semibold text-ink">
                  Shopify OAuth 2.0
                </div>
                <div className="text-[11px] text-zinc-500 mt-0.5">
                  Scoped least-privilege tokens
                </div>
              </div>
              <div className="p-2">
                <div className="font-mono text-xs font-semibold text-ink">
                  App Bridge JWT
                </div>
                <div className="text-[11px] text-zinc-500 mt-0.5">
                  Verified session authentication
                </div>
              </div>
              <div className="p-2">
                <div className="font-mono text-xs font-semibold text-ink">
                  IP Allowlist
                </div>
                <div className="text-[11px] text-zinc-500 mt-0.5">
                  Enterprise API access control
                </div>
              </div>
              <div className="p-2">
                <div className="font-mono text-xs font-semibold text-ink">
                  GDPR Compliant
                </div>
                <div className="text-[11px] text-zinc-500 mt-0.5">
                  Automated webhook redaction
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1 p-2">
                <div className="font-mono text-xs font-semibold text-ink">
                  EU Infrastructure
                </div>
                <div className="text-[11px] text-zinc-500 mt-0.5">
                  Sarajevo &amp; Tartu Operations
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
