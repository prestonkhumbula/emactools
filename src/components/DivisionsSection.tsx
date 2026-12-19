import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  HardHat,
  Wrench,
  Zap,
} from 'lucide-react';
import { DIVISIONS, DivisionId } from '../data/emacData';
import { SmartImage } from './SmartImage';

interface DivisionsSectionProps {
  onSelectDivision: (divisionId: DivisionId) => void;
}

const DIVISION_ICONS: Record<DivisionId, typeof Wrench> = {
  plumbing: Wrench,
  electrical: Zap,
  building: Building2,
  safety: HardHat,
};

export function DivisionsSection({ onSelectDivision }: DivisionsSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="divisions"
      className="no-print border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C85A08]">
              Core Supply Departments
            </p>
            <h2
              className="mt-2 font-display text-4xl font-extrabold uppercase tracking-[0.01em] text-[#111926] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Four Hardware Divisions
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#475569] sm:text-[15px]">
            Select any department to filter the trade catalogue below and add specifications directly
            to your requisition list.
          </p>
        </div>

        {/* Interactive 4-Division Bento Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
          {DIVISIONS.map((division, idx) => {
            const Icon = DIVISION_ICONS[division.id];
            return (
              <motion.article
                key={division.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => onSelectDivision(division.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectDivision(division.id);
                  }
                }}
                className="group relative flex cursor-pointer flex-col overflow-hidden border border-[#E2E8F0] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CBD5E1] hover:shadow-xl hover:shadow-slate-900/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F38121]"
              >
                {/* Semantic top-border illumination bar */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-100 transition-transform duration-300"
                  style={{ backgroundColor: division.accentHex }}
                />

                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#111926]">
                  <SmartImage
                    src={division.image}
                    alt={division.imageAlt}
                    fallbackLabel={division.title}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111926]/80 via-[#111926]/15 to-transparent"
                    aria-hidden="true"
                  />

                  <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-4">
                    <div className="flex items-center gap-2.5 text-white">
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center bg-[#111926]/90"
                        style={{ color: division.id === 'building' ? '#E2E8F0' : division.accentHex }}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-xs font-semibold tracking-[0.12em] text-slate-200">
                        {division.index}. {division.skuPrefix}
                      </span>
                    </div>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/20 bg-[#111926]/85 text-white transition-all duration-300 group-hover:rotate-12 group-hover:border-[#F38121] group-hover:bg-[#F38121] group-hover:text-[#111926]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl font-bold uppercase tracking-[0.02em] text-[#111926] sm:text-[28px]">
                    {division.index}. {division.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {division.summary}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-x-4 gap-y-2 border-t border-[#E2E8F0] pt-4 text-xs text-[#334155] sm:grid-cols-2">
                    {division.specs.map((spec) => (
                      <li key={spec} className="flex items-center gap-2">
                        <span
                          className="h-1.5 w-1.5 shrink-0"
                          style={{ backgroundColor: division.accentHex }}
                          aria-hidden="true"
                        />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-5">
                    <span
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] transition-colors group-hover:underline"
                      style={{ color: division.textAccentHex }}
                    >
                      <span>Filter {division.shortTitle} Stock</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
