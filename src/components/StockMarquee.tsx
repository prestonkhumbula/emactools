import { MARQUEE_ITEMS } from '../data/emacData';

export function StockMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      aria-label="Core stocked hardware categories"
      className="no-print emac-marquee-wrap overflow-hidden border-b border-[#28364D] bg-[#0B1019] py-3.5"
    >
      <div className="emac-marquee-track items-center gap-8">
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex shrink-0 items-center gap-8"
          >
            <span className="font-mono text-xs font-semibold tracking-[0.14em] text-slate-200">
              {item}
            </span>
            <span
              className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#F38121]"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
