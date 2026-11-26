'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

const SiteContext = createContext({
  openInstallModal: () => {},
  openBriefingModal: () => {},
  showToast: () => {},
});

export function useSite() {
  return useContext(SiteContext);
}

export function SiteProvider({ children }) {
  const [installOpen, setInstallOpen] = useState(false);
  const [installPlan, setInstallPlan] = useState('Free Trial — 14 Days');
  const [storeDomain, setStoreDomain] = useState('');

  const [briefingOpen, setBriefingOpen] = useState(false);
  const [entEmail, setEntEmail] = useState('');
  const [entPlatform, setEntPlatform] = useState('Shopify Plus');
  const [entSkus, setEntSkus] = useState('1,000 – 10,000 SKUs');

  const [toasts, setToasts] = useState([]);
  const installInputRef = useRef(null);
  const briefingInputRef = useRef(null);
  const toastIdRef = useRef(0);

  const showToast = useCallback((message) => {
    const id = ++toastIdRef.current;
    setToasts((prev) => [...prev, { id, message, leaving: false }]);

    setTimeout(() => {
      setToasts((prev) =>
        prev.map((t) => (t.id === id ? { ...t, leaving: true } : t))
      );
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 300);
    }, 3400);
  }, []);

  const openInstallModal = useCallback((planText) => {
    setInstallPlan(planText || 'Free Trial — 14 Days');
    setInstallOpen(true);
    setTimeout(() => installInputRef.current?.focus(), 60);
  }, []);

  const openBriefingModal = useCallback(() => {
    setBriefingOpen(true);
    setTimeout(() => briefingInputRef.current?.focus(), 60);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setInstallOpen(false);
        setBriefingOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const submitInstallForm = (e) => {
    e.preventDefault();
    const cleaned = storeDomain
      .trim()
      .replace(/^https?:\/\//i, '')
      .replace(/\.myshopify\.com.*$/i, '');
    setInstallOpen(false);
    setStoreDomain('');
    showToast(
      `Initiating Shopify OAuth 2.0 handshake for ${cleaned}.myshopify.com...`
    );
  };

  const submitBriefingForm = (e) => {
    e.preventDefault();
    const email = entEmail.trim();
    setBriefingOpen(false);
    setEntEmail('');
    showToast(
      `Technical briefing request logged for ${email}. EU engineering team notified.`
    );
  };

  return (
    <SiteContext.Provider
      value={{ openInstallModal, openBriefingModal, showToast }}
    >
      {children}

      {/* MODAL 1: INSTALL ON SHOPIFY */}
      {installOpen && (
        <div
          id="install-modal"
          onClick={(e) => {
            if (e.target === e.currentTarget) setInstallOpen(false);
          }}
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md rounded-2xl bg-surface border border-white/[0.12] p-6 sm:p-7 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                  SHOPIFY APP STORE
                </span>
                <h3 className="mt-1 text-lg font-semibold text-white">
                  Install NexGen AI
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInstallOpen(false)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.08]"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            <form onSubmit={submitInstallForm} className="mt-5 space-y-4">
              <div className="rounded-xl bg-obsidian border border-white/[0.07] px-4 py-3 flex items-center justify-between text-xs">
                <span className="text-zinc-400">Selected Plan</span>
                <span className="font-mono text-white font-medium">
                  {installPlan}
                </span>
              </div>

              <div>
                <label
                  htmlFor="shopify-store-domain"
                  className="block text-xs font-medium text-zinc-300 mb-1.5"
                >
                  Shopify Store Domain
                </label>
                <div className="relative">
                  <input
                    ref={installInputRef}
                    type="text"
                    id="shopify-store-domain"
                    required
                    value={storeDomain}
                    onChange={(e) => setStoreDomain(e.target.value)}
                    placeholder="your-store"
                    className="w-full pl-3.5 pr-32 py-3 rounded-xl bg-obsidian border border-white/[0.12] text-sm text-white font-mono placeholder-zinc-500 focus:outline-none focus:border-white/40"
                  />
                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2 font-mono text-xs text-zinc-500">
                    .myshopify.com
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-white text-obsidian text-sm font-medium hover:bg-zinc-200 transition-colors"
              >
                Continue with Shopify OAuth 2.0
              </button>

              <p className="text-[11px] text-center text-zinc-500">
                Verified App Bridge session tokens • Instant 1-click uninstall
                anytime.{' '}
                <a
                  href="https://apps.shopify.com/analytics-app-2"
                  target="_blank"
                  rel="noreferrer"
                  className="text-zinc-300 underline underline-offset-4 hover:text-white"
                >
                  Open Shopify App Store
                </a>
              </p>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: REQUEST TECHNICAL BRIEFING (Enterprise) */}
      {briefingOpen && (
        <div
          id="briefing-modal"
          onClick={(e) => {
            if (e.target === e.currentTarget) setBriefingOpen(false);
          }}
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md rounded-2xl bg-surface border border-white/[0.12] p-6 sm:p-7 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                  ENTERPRISE ARCHITECTURE
                </span>
                <h3 className="mt-1 text-lg font-semibold text-white">
                  Request Technical Briefing
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setBriefingOpen(false)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.08]"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            <form onSubmit={submitBriefingForm} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="ent-email"
                  className="block text-xs font-medium text-zinc-300 mb-1.5"
                >
                  Work Email
                </label>
                <input
                  ref={briefingInputRef}
                  type="email"
                  id="ent-email"
                  required
                  value={entEmail}
                  onChange={(e) => setEntEmail(e.target.value)}
                  placeholder="cto@yourbrand.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-white/[0.12] text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white/40"
                />
              </div>
              <div>
                <label
                  htmlFor="ent-platform"
                  className="block text-xs font-medium text-zinc-300 mb-1.5"
                >
                  Commerce Platform
                </label>
                <select
                  id="ent-platform"
                  value={entPlatform}
                  onChange={(e) => setEntPlatform(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-white/[0.12] text-sm text-white focus:outline-none focus:border-white/40"
                >
                  <option>Shopify Plus</option>
                  <option>Custom Headless (Next.js / Hydrogen)</option>
                  <option>WooCommerce Enterprise</option>
                  <option>Magento / Adobe Commerce</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="ent-skus"
                  className="block text-xs font-medium text-zinc-300 mb-1.5"
                >
                  Catalog Volume
                </label>
                <select
                  id="ent-skus"
                  value={entSkus}
                  onChange={(e) => setEntSkus(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-white/[0.12] text-sm text-white focus:outline-none focus:border-white/40"
                >
                  <option>1,000 – 10,000 SKUs</option>
                  <option>10,000 – 100,000 SKUs</option>
                  <option>100,000+ SKUs (Dedicated pgvector cluster)</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-full bg-white text-obsidian text-sm font-medium hover:bg-zinc-200 transition-colors"
              >
                Schedule Engineering Review
              </button>
            </form>
          </div>
        </div>
      )}

      {/* SUBTLE ARCHITECTURAL TOAST NOTIFICATION */}
      <div
        id="toast-container"
        className="fixed bottom-5 right-5 z-[80] pointer-events-none max-w-sm"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto mb-2 px-4 py-3 rounded-xl bg-elevated border border-white/[0.14] text-xs text-zinc-100 shadow-2xl flex items-center gap-2.5 transition-all duration-300 ${
              toast.leaving
                ? 'opacity-0 translate-y-1.5'
                : 'opacity-100 translate-y-0'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </SiteContext.Provider>
  );
}
