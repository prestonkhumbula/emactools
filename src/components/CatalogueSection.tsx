import { AnimatePresence, motion } from 'framer-motion';
import {
  FileText,
  Minus,
  Plus,
  Search,
  X,
} from 'lucide-react';
import {
  CATALOGUE_ITEMS,
  DIVISION_MAP,
  DIVISIONS,
  DivisionId,
} from '../data/emacData';
import { SmartImage } from './SmartImage';

export type FilterValue = 'all' | DivisionId;

interface CatalogueSectionProps {
  activeFilter: FilterValue;
  onFilterChange: (filter: FilterValue) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  quantities: Record<string, number>;
  onAdd: (id: string) => void;
  onDecrement: (id: string) => void;
  onOpenQuote: () => void;
}

const FILTER_TABS: { id: FilterValue; label: string }[] = [
  { id: 'all', label: 'All Stock' },
  ...DIVISIONS.map((d) => ({ id: d.id as FilterValue, label: d.shortTitle })),
];

export function CatalogueSection({
  activeFilter,
  onFilterChange,
  searchQuery,
  onSearchChange,
  quantities,
  onAdd,
  onDecrement,
  onOpenQuote,
}: CatalogueSectionProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = CATALOGUE_ITEMS.filter((item) => {
    const matchesDivision =
      activeFilter === 'all' || item.division === activeFilter;
    if (!matchesDivision) return false;
    if (!normalizedQuery) return true;
    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.sku.toLowerCase().includes(normalizedQuery) ||
      item.spec.toLowerCase().includes(normalizedQuery) ||
      item.application.toLowerCase().includes(normalizedQuery) ||
      item.unit.toLowerCase().includes(normalizedQuery)
    );
  });

  const totalSelected = Object.values(quantities).reduce((sum, n) => sum + n, 0);

  return (
    <section
      id="catalogue"
      className="no-print border-b border-[#E2E8F0] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E2E8F0] pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C85A08]">
              Counter Reference Catalogue
            </p>
            <h2
              className="mt-2 font-display text-4xl font-extrabold uppercase tracking-[0.01em] text-[#111926] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Build Your Trade Requisition
            </h2>
          </div>

          {/* Search input */}
          <div className="relative w-full lg:w-80">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search SKU, cable, valve, boot..."
              aria-label="Search hardware catalogue"
              className="h-11 w-full border border-[#CBD5E1] bg-[#F8FAFC] pl-10 pr-9 text-sm text-[#111926] placeholder:text-[#64748B] transition-colors focus:border-[#111926] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F38121]/30"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center text-[#64748B] hover:text-[#111926]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Filter bar with Framer Motion layoutId active highlight */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter hardware by division"
            className="flex flex-wrap items-center gap-1 bg-[#F1F5F9] p-1"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onFilterChange(tab.id)}
                  className={`relative cursor-pointer whitespace-nowrap px-4 py-2 text-xs font-semibold uppercase tracking-[0.06em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F38121] ${
                    isActive ? 'text-white' : 'text-[#475569] hover:text-[#111926]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="catalogueFilterPill"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-0 bg-[#111926]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 text-xs text-[#475569]">
            <span className="font-mono tabular-nums">
              Showing {filteredItems.length} of {CATALOGUE_ITEMS.length} lines
            </span>
            {totalSelected > 0 && (
              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex cursor-pointer items-center gap-1.5 font-mono font-semibold text-[#C85A08] underline-offset-4 hover:underline"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Review {totalSelected} selected</span>
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const division = DIVISION_MAP[item.division];
              const qty = quantities[item.id] || 0;

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className={`flex flex-col border bg-[#F8FAFC] transition-colors ${
                    qty > 0
                      ? 'border-[#F38121] bg-white shadow-sm'
                      : 'border-[#E2E8F0] hover:border-[#CBD5E1] hover:bg-white'
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#111926]">
                    <SmartImage
                      src={item.image}
                      alt={item.name}
                      fallbackLabel={item.sku}
                      className="h-full w-full"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    {/* Clean unboxed metadata row */}
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#64748B]">
                      <span className="font-semibold text-[#111926]">{item.sku}</span>
                      <span aria-hidden="true">·</span>
                      <span style={{ color: division.textAccentHex }}>
                        {division.shortTitle}
                      </span>
                      <span className="ml-auto text-[#475569]">{item.unit}</span>
                    </div>

                    <h3 className="mt-2.5 text-[17px] font-semibold leading-snug text-[#111926]">
                      {item.name}
                    </h3>

                    <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                      {item.spec}
                    </p>

                    <div className="mt-auto pt-5">
                      <div className="mb-3 flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-xs text-[#64748B]">
                        <span className="truncate">{item.application}</span>
                      </div>

                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => onAdd(item.id)}
                          className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 border border-[#111926] bg-[#111926] px-4 text-xs font-bold uppercase tracking-[0.06em] text-white transition-colors hover:border-[#F38121] hover:bg-[#F38121] hover:text-[#111926] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F38121]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Add to Quote</span>
                        </button>
                      ) : (
                        <div className="flex h-10 items-stretch border border-[#111926] bg-white">
                          <button
                            type="button"
                            onClick={() => onDecrement(item.id)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="flex w-11 cursor-pointer items-center justify-center border-r border-[#CBD5E1] text-[#111926] transition-colors hover:bg-[#F1F5F9]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <div className="flex flex-1 items-center justify-center font-mono text-xs font-semibold tabular-nums text-[#111926]">
                            {qty} in quote
                          </div>
                          <button
                            type="button"
                            onClick={() => onAdd(item.id)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="flex w-11 cursor-pointer items-center justify-center border-l border-[#CBD5E1] bg-[#F38121] text-[#111926] transition-colors hover:bg-[#D96B0F]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="mt-8 border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-6 py-12 text-center">
            <p className="text-base font-semibold text-[#111926]">
              No matching stock items found
            </p>
            <p className="mt-1 text-sm text-[#475569]">
              Try clearing your search or switching back to all divisions. Call 0777 038 035 for
              special-order items.
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onFilterChange('all');
              }}
              className="mt-4 inline-flex h-10 cursor-pointer items-center justify-center bg-[#111926] px-5 text-xs font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F38121] hover:text-[#111926]"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
