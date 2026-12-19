import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Copy,
  FileText,
  MapPin,
  Minus,
  Plus,
  Printer,
  Send,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { CATALOGUE_ITEMS, COMPANY_INFO } from '../data/emacData';

export interface RequisitionMeta {
  name: string;
  company: string;
  fulfillment: 'collect' | 'deliver';
  notes: string;
}

interface QuoteDrawerProps {
  open: boolean;
  onClose: () => void;
  quantities: Record<string, number>;
  onAdd: (id: string) => void;
  onDecrement: (id: string) => void;
  onRemove: (id: string) => void;
  onClearAll: () => void;
  meta: RequisitionMeta;
  onMetaChange: (next: RequisitionMeta) => void;
  onCopyText: (value: string, label: string) => void;
}

export function formatRequisitionText(
  quantities: Record<string, number>,
  meta: RequisitionMeta,
): string {
  const lines = CATALOGUE_ITEMS.filter((item) => (quantities[item.id] || 0) > 0).map(
    (item) =>
      `- ${item.sku} | ${item.name} | Qty: ${quantities[item.id]} (${item.unit})`,
  );

  const fulfillmentLabel =
    meta.fulfillment === 'collect'
      ? 'Collect at 12 Edison Sithole, Paulington, Mutare'
      : 'Mutare Site Delivery';

  return [
    'EMAC TOOLS (PVT) LTD — TRADE QUOTATION REQUEST',
    'Address: 12 Edison Sithole, Paulington, Mutare, Zimbabwe',
    '----------------------------------------',
    `Contact Name: ${meta.name.trim() || 'Not provided'}`,
    `Company / Site: ${meta.company.trim() || 'Direct Contractor'}`,
    `Fulfillment: ${fulfillmentLabel}`,
    '',
    'REQUESTED BILL OF MATERIALS:',
    ...(lines.length > 0 ? lines : ['- (No catalogue items added yet)']),
    ...(meta.notes.trim() ? ['', `Additional Notes: ${meta.notes.trim()}`] : []),
    '',
    'Please confirm pricing, current availability, and readiness.',
  ].join('\n');
}

export function QuoteDrawer({
  open,
  onClose,
  quantities,
  onAdd,
  onDecrement,
  onRemove,
  onClearAll,
  meta,
  onMetaChange,
  onCopyText,
}: QuoteDrawerProps) {
  const selectedItems = CATALOGUE_ITEMS.filter((item) => (quantities[item.id] || 0) > 0);
  const totalUnits = selectedItems.reduce((sum, item) => sum + (quantities[item.id] || 0), 0);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  const requisitionText = formatRequisitionText(quantities, meta);
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.phones[0].whatsapp}?text=${encodeURIComponent(
    requisitionText,
  )}`;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="no-print fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0B1019]/75 backdrop-blur-xs"
          />

          {/* Slide-over panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-[#28364D] bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#28364D] bg-[#111926] px-6 py-4 text-white">
              <div>
                <h2
                  id="quote-drawer-title"
                  className="font-display text-2xl font-extrabold uppercase tracking-[0.02em]"
                >
                  Trade Quote Requisition
                </h2>
                <p className="mt-0.5 font-mono text-[11px] text-slate-300">
                  {selectedItems.length} lines · {totalUnits} total units
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quote drawer"
                className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#28364D] bg-[#1B2638] text-slate-200 transition-colors hover:border-[#F38121] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {selectedItems.length === 0 ? (
                <div className="border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-8 text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center border border-[#CBD5E1] bg-white text-[#475569]">
                    <FileText className="h-5 w-5" />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-[#111926]">
                    Your requisition list is empty
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    Add items from the catalogue to build a Bill of Materials, or send a quick
                    message directly with custom notes below.
                  </p>
                </div>
              ) : (
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#475569]">
                      Selected Materials
                    </span>
                    <button
                      type="button"
                      onClick={onClearAll}
                      className="cursor-pointer font-mono text-[11px] font-medium text-[#64748B] hover:text-[#DC2626]"
                    >
                      Clear all
                    </button>
                  </div>

                  <ul className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] bg-[#F8FAFC]">
                    {selectedItems.map((item) => {
                      const qty = quantities[item.id] || 0;
                      return (
                        <li key={item.id} className="p-3.5">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <div className="font-mono text-[11px] font-semibold text-[#C85A08]">
                                {item.sku} · {item.unit}
                              </div>
                              <div className="mt-0.5 text-sm font-semibold text-[#111926]">
                                {item.name}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemove(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center text-[#64748B] hover:bg-white hover:text-[#DC2626]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center gap-2">
                            <div className="inline-flex h-8 items-stretch border border-[#CBD5E1] bg-white">
                              <button
                                type="button"
                                onClick={() => onDecrement(item.id)}
                                aria-label={`Decrease quantity of ${item.name}`}
                                className="flex w-8 cursor-pointer items-center justify-center border-r border-[#CBD5E1] text-[#111926] hover:bg-[#F1F5F9]"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="flex min-w-10 items-center justify-center font-mono text-xs font-semibold tabular-nums text-[#111926]">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => onAdd(item.id)}
                                aria-label={`Increase quantity of ${item.name}`}
                                className="flex w-8 cursor-pointer items-center justify-center border-l border-[#CBD5E1] text-[#111926] hover:bg-[#F1F5F9]"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="text-xs text-[#64748B]">× {item.unit}</span>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {/* Contractor & Fulfillment Details */}
              <div className="mt-6 space-y-4 border-t border-[#E2E8F0] pt-5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#475569]">
                  Requisition Details
                </p>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="req-name"
                      className="mb-1 block text-xs font-medium text-[#334155]"
                    >
                      Your Name
                    </label>
                    <input
                      id="req-name"
                      type="text"
                      value={meta.name}
                      onChange={(e) => onMetaChange({ ...meta, name: e.target.value })}
                      placeholder="e.g. T. Moyo"
                      className="h-10 w-full border border-[#CBD5E1] bg-white px-3 text-sm text-[#111926] focus:border-[#111926] focus:outline-none focus:ring-2 focus:ring-[#F38121]/30"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="req-company"
                      className="mb-1 block text-xs font-medium text-[#334155]"
                    >
                      Company / Site Name
                    </label>
                    <input
                      id="req-company"
                      type="text"
                      value={meta.company}
                      onChange={(e) => onMetaChange({ ...meta, company: e.target.value })}
                      placeholder="e.g. Sakubva Site"
                      className="h-10 w-full border border-[#CBD5E1] bg-white px-3 text-sm text-[#111926] focus:border-[#111926] focus:outline-none focus:ring-2 focus:ring-[#F38121]/30"
                    />
                  </div>
                </div>

                <div>
                  <span className="mb-1.5 block text-xs font-medium text-[#334155]">
                    Collection / Delivery Option
                  </span>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => onMetaChange({ ...meta, fulfillment: 'collect' })}
                      className={`flex cursor-pointer items-start gap-2.5 border p-3 text-left transition-colors ${
                        meta.fulfillment === 'collect'
                          ? 'border-[#111926] bg-[#111926] text-white'
                          : 'border-[#CBD5E1] bg-white text-[#334155] hover:border-[#111926]'
                      }`}
                    >
                      <MapPin
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          meta.fulfillment === 'collect' ? 'text-[#F38121]' : 'text-[#64748B]'
                        }`}
                      />
                      <span className="text-xs leading-snug">
                        <span className="block font-semibold">Counter Collect</span>
                        <span
                          className={
                            meta.fulfillment === 'collect'
                              ? 'text-slate-300'
                              : 'text-[#64748B]'
                          }
                        >
                          12 Edison Sithole, Paulington
                        </span>
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onMetaChange({ ...meta, fulfillment: 'deliver' })}
                      className={`flex cursor-pointer items-start gap-2.5 border p-3 text-left transition-colors ${
                        meta.fulfillment === 'deliver'
                          ? 'border-[#111926] bg-[#111926] text-white'
                          : 'border-[#CBD5E1] bg-white text-[#334155] hover:border-[#111926]'
                      }`}
                    >
                      <Truck
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          meta.fulfillment === 'deliver' ? 'text-[#F38121]' : 'text-[#64748B]'
                        }`}
                      />
                      <span className="text-xs leading-snug">
                        <span className="block font-semibold">Site Delivery</span>
                        <span
                          className={
                            meta.fulfillment === 'deliver'
                              ? 'text-slate-300'
                              : 'text-[#64748B]'
                          }
                        >
                          Mutare area dispatch
                        </span>
                      </span>
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="req-notes"
                    className="mb-1 block text-xs font-medium text-[#334155]"
                  >
                    Custom Items / Sizes / Tender Notes
                  </label>
                  <textarea
                    id="req-notes"
                    rows={3}
                    value={meta.notes}
                    onChange={(e) => onMetaChange({ ...meta, notes: e.target.value })}
                    placeholder="Add boot sizes, cable lengths, pipe diameters, or special-order items..."
                    className="w-full resize-none border border-[#CBD5E1] bg-white p-3 text-sm text-[#111926] focus:border-[#111926] focus:outline-none focus:ring-2 focus:ring-[#F38121]/30"
                  />
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div className="space-y-2.5 border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-full items-center justify-center gap-2 bg-[#F38121] px-4 text-xs font-bold uppercase tracking-[0.07em] text-[#111926] transition-colors hover:bg-[#D96B0F]"
              >
                <Send className="h-4 w-4" />
                <span>Send Requisition via WhatsApp</span>
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onCopyText(requisitionText, 'Requisition BOM')}
                  className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 border border-[#111926] bg-white px-3 text-xs font-semibold text-[#111926] transition-colors hover:bg-[#111926] hover:text-white"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Text</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 border border-[#CBD5E1] bg-white px-3 text-xs font-semibold text-[#111926] transition-colors hover:border-[#111926]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print A4 Sheet</span>
                </button>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
