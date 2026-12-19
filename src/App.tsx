import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { AuthoritySection } from './components/AuthoritySection';
import { CatalogueSection, FilterValue } from './components/CatalogueSection';
import { CounterSection } from './components/CounterSection';
import { DivisionsSection } from './components/DivisionsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MobileActionBar } from './components/MobileActionBar';
import { PrintRequisition } from './components/PrintRequisition';
import { QuoteDrawer, RequisitionMeta } from './components/QuoteDrawer';
import { StockMarquee } from './components/StockMarquee';
import { DivisionId } from './data/emacData';

const STORAGE_KEY_ITEMS = 'emac_tools_quote_items_v1';
const STORAGE_KEY_META = 'emac_tools_quote_meta_v1';

const DEFAULT_META: RequisitionMeta = {
  name: '',
  company: '',
  fulfillment: 'collect',
  notes: '',
};

function readInitialQuantities(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_ITEMS);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function readInitialMeta(): RequisitionMeta {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_META);
    if (!raw) return DEFAULT_META;
    const parsed = JSON.parse(raw);
    return {
      name: typeof parsed?.name === 'string' ? parsed.name : '',
      company: typeof parsed?.company === 'string' ? parsed.company : '',
      fulfillment: parsed?.fulfillment === 'deliver' ? 'deliver' : 'collect',
      notes: typeof parsed?.notes === 'string' ? parsed.notes : '',
    };
  } catch {
    return DEFAULT_META;
  }
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [quantities, setQuantities] = useState<Record<string, number>>(readInitialQuantities);
  const [meta, setMeta] = useState<RequisitionMeta>(readInitialMeta);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_ITEMS, JSON.stringify(quantities));
    } catch {
      // Ignore storage quota errors
    }
  }, [quantities]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_META, JSON.stringify(meta));
    } catch {
      // Ignore storage quota errors
    }
  }, [meta]);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleCopyText = useCallback(
    async (value: string, label: string) => {
      try {
        await navigator.clipboard.writeText(value);
        showToast(`${label} copied to clipboard`);
      } catch {
        // Fallback for restricted clipboard contexts
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast(`${label} copied to clipboard`);
      }
    },
    [showToast],
  );

  const handleAdd = useCallback((id: string) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  }, []);

  const handleDecrement = useCallback((id: string) => {
    setQuantities((prev) => {
      const nextQty = (prev[id] || 0) - 1;
      if (nextQty <= 0) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: nextQty };
    });
  }, []);

  const handleRemove = useCallback((id: string) => {
    setQuantities((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }, []);

  const handleClearAll = useCallback(() => {
    setQuantities({});
    showToast('Quote list cleared');
  }, [showToast]);

  const handleSelectDivision = useCallback((divisionId: DivisionId) => {
    setActiveFilter(divisionId);
    setSearchQuery('');
    const el = document.getElementById('catalogue');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleBuildQuote = useCallback(() => {
    const el = document.getElementById('catalogue');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const quoteCount = Object.values(quantities).reduce((sum, n) => sum + n, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8FAFC] text-[#111926]">
        <Header
          quoteCount={quoteCount}
          onOpenQuote={() => setDrawerOpen(true)}
          onCopyText={handleCopyText}
        />

        <main>
          <Hero
            onBuildQuote={handleBuildQuote}
            onSelectDivision={handleSelectDivision}
          />
          <StockMarquee />
          <DivisionsSection onSelectDivision={handleSelectDivision} />
          <CatalogueSection
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            quantities={quantities}
            onAdd={handleAdd}
            onDecrement={handleDecrement}
            onOpenQuote={() => setDrawerOpen(true)}
          />
          <AuthoritySection />
          <CounterSection onCopyText={handleCopyText} />
        </main>

        <Footer onSelectDivision={handleSelectDivision} />

        <MobileActionBar
          quoteCount={quoteCount}
          onOpenQuote={() => setDrawerOpen(true)}
        />

        <QuoteDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          quantities={quantities}
          onAdd={handleAdd}
          onDecrement={handleDecrement}
          onRemove={handleRemove}
          onClearAll={handleClearAll}
          meta={meta}
          onMetaChange={setMeta}
          onCopyText={handleCopyText}
        />

        <PrintRequisition quantities={quantities} meta={meta} />

        {/* Toast notification */}
        <AnimatePresence>
          {toast && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="no-print fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 border border-[#28364D] bg-[#111926] px-4 py-2.5 text-xs font-medium text-white shadow-xl md:bottom-6"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F38121]" />
              <span className="whitespace-nowrap">{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
