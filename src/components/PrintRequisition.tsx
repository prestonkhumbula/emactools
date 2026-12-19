import { CATALOGUE_ITEMS, COMPANY_INFO } from '../data/emacData';
import { EmacLogo } from './EmacLogo';
import { RequisitionMeta } from './QuoteDrawer';

interface PrintRequisitionProps {
  quantities: Record<string, number>;
  meta: RequisitionMeta;
}

export function PrintRequisition({ quantities, meta }: PrintRequisitionProps) {
  const selectedItems = CATALOGUE_ITEMS.filter((item) => (quantities[item.id] || 0) > 0);
  const today = new Date().toLocaleDateString('en-ZW', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="print-only mx-auto max-w-3xl bg-white p-8 text-[#111926]">
      <div className="flex items-start justify-between border-b-2 border-[#111926] pb-5">
        <EmacLogo variant="horizontal-light" showSubline />
        <div className="text-right font-mono text-[11px] leading-relaxed text-[#475569]">
          <div className="font-semibold text-[#111926]">{COMPANY_INFO.name}</div>
          <div>{COMPANY_INFO.streetAddress}</div>
          <div>{COMPANY_INFO.city}</div>
          <div>
            Tel: {COMPANY_INFO.phones[0].display} / {COMPANY_INFO.phones[1].display}
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-baseline justify-between">
        <h1 className="font-display text-3xl font-extrabold uppercase tracking-[0.02em]">
          Trade Quotation Requisition
        </h1>
        <span className="font-mono text-xs text-[#475569]">Date: {today}</span>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-4 border border-[#CBD5E1] bg-[#F8FAFC] p-4 text-xs">
        <div>
          <div className="font-mono text-[10px] uppercase text-[#64748B]">Requested By</div>
          <div className="mt-1 font-semibold">{meta.name.trim() || '—'}</div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase text-[#64748B]">Company / Site</div>
          <div className="mt-1 font-semibold">{meta.company.trim() || '—'}</div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase text-[#64748B]">Fulfillment</div>
          <div className="mt-1 font-semibold">
            {meta.fulfillment === 'collect'
              ? 'Collect at Paulington Counter'
              : 'Mutare Site Delivery'}
          </div>
        </div>
      </div>

      <table className="mt-6 w-full border-collapse text-left text-xs">
        <thead>
          <tr className="border-b-2 border-[#111926] font-mono text-[10px] uppercase text-[#475569]">
            <th className="py-2 pr-3">SKU</th>
            <th className="py-2 pr-3">Item Description</th>
            <th className="py-2 pr-3">Unit</th>
            <th className="py-2 text-right">Qty</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E2E8F0]">
          {selectedItems.length > 0 ? (
            selectedItems.map((item) => (
              <tr key={item.id}>
                <td className="py-2.5 pr-3 font-mono font-semibold">{item.sku}</td>
                <td className="py-2.5 pr-3">
                  <div className="font-semibold text-[#111926]">{item.name}</div>
                  <div className="text-[11px] text-[#64748B]">{item.spec}</div>
                </td>
                <td className="py-2.5 pr-3 text-[#475569]">{item.unit}</td>
                <td className="py-2.5 text-right font-mono font-semibold tabular-nums">
                  {quantities[item.id]}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4} className="py-6 text-center text-[#64748B]">
                No catalogue lines selected — see custom notes below.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {meta.notes.trim() && (
        <div className="mt-6 border border-[#E2E8F0] p-4 text-xs">
          <div className="font-mono text-[10px] uppercase text-[#64748B]">
            Notes &amp; Special Orders
          </div>
          <p className="mt-1 whitespace-pre-wrap text-[#111926]">{meta.notes}</p>
        </div>
      )}

      <div className="mt-12 grid grid-cols-2 gap-10 border-t border-[#CBD5E1] pt-6 text-xs text-[#475569]">
        <div>
          <div className="h-8 border-b border-dashed border-[#94A3B8]" />
          <div className="mt-2 font-mono text-[10px] uppercase">Prepared / Authorised By</div>
        </div>
        <div>
          <div className="h-8 border-b border-dashed border-[#94A3B8]" />
          <div className="mt-2 font-mono text-[10px] uppercase">Emac Tools Counter Desk</div>
        </div>
      </div>
    </div>
  );
}
