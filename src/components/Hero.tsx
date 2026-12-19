import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  FileText,
  HardHat,
  Phone,
  Wrench,
  Zap,
} from 'lucide-react';
import { COMPANY_INFO, IMAGES } from '../data/emacData';
import { SmartImage } from './SmartImage';

interface HeroProps {
  onBuildQuote: () => void;
  onSelectDivision: (divisionId: 'plumbing' | 'electrical' | 'building' | 'safety') => void;
}

const HEADLINE_LINES = [
  'Built for serious',
  'trade & site work',
];

const QUICK_DIVISIONS = [
  { id: 'plumbing' as const, label: 'Plumbing', accent: '#0284C7', Icon: Wrench },
  { id: 'electrical' as const, label: 'Electrical', accent: '#F38121', Icon: Zap },
  { id: 'building' as const, label: 'Building', accent: '#94A3B8', Icon: Building2 },
  { id: 'safety' as const, label: 'Safety PPE', accent: '#22C55E', Icon: HardHat },
];

export function Hero({ onBuildQuote, onSelectDivision }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 48]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : -24]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="no-print relative overflow-x-clip border-b border-[#28364D] bg-[#111926] text-white"
    >
      {/* Subtle architectural blueprint coordinate grid */}
      <div
        className="blueprint-grid pointer-events-none absolute inset-0 opacity-80"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#0B1019]/70 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#F38121]/[0.07] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-10 px-4 py-14 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Left editorial column */}
        <div className="flex flex-col justify-center lg:col-span-6">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mb-5 flex flex-wrap items-center gap-2 font-mono text-xs font-medium tracking-[0.08em] text-[#F38121]"
          >
            <span>Emac Tools (Pvt) Ltd</span>
            <span aria-hidden="true" className="text-[#475569]">/</span>
            <span className="text-slate-300">12 Edison Sithole, Paulington, Mutare</span>
          </motion.div>

          <h1
            className="font-display font-extrabold uppercase tracking-[0.01em] text-white"
            style={{
              fontSize: 'clamp(2.75rem, 5.2vw, 4.75rem)',
              lineHeight: 0.96,
              textWrap: 'balance',
            }}
          >
            {HEADLINE_LINES.map((line, idx) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={prefersReducedMotion ? false : { y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.08 + idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {idx === 1 ? (
                    <>
                      trade <span className="text-[#F38121]">&amp;</span> site work
                    </>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-[17px]"
          >
            Hardware and industrial trade supply built around contractors, plumbers, electricians,
            and site managers in Mutare. Counter-ready stock across four core divisions with fast
            requisition pricing straight from our Paulington desk.
          </motion.p>

          {/* Primary & secondary CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <motion.button
              type="button"
              onClick={onBuildQuote}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 26 }}
              className="inline-flex h-12 cursor-pointer items-center gap-2.5 whitespace-nowrap bg-[#F38121] px-6 text-sm font-bold uppercase tracking-[0.06em] text-[#111926] transition-colors hover:bg-[#D96B0F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <FileText className="h-4 w-4 shrink-0" />
              <span>Build a Trade Quote</span>
            </motion.button>

            <a
              href="#divisions"
              className="inline-flex h-12 items-center gap-2 whitespace-nowrap border border-[#3B4C66] bg-[#1B2638]/70 px-6 text-sm font-semibold uppercase tracking-[0.05em] text-white transition-colors hover:border-[#F38121] hover:text-[#F38121] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F38121]"
            >
              <span>Browse 4 Divisions</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </a>
          </motion.div>

          {/* Direct trade counter line strip */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.48 }}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#28364D] pt-6"
          >
            {COMPANY_INFO.phones.map((phone) => (
              <a
                key={phone.tel}
                href={`tel:${phone.tel}`}
                className="group flex items-center gap-3 transition-colors"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#28364D] bg-[#1B2638] text-[#F38121] transition-colors group-hover:border-[#F38121]">
                  <Phone className="h-4 w-4" />
                </span>
                <span>
                  <span className="block font-mono text-sm font-semibold tabular-nums text-white group-hover:text-[#F38121]">
                    {phone.display}
                  </span>
                  <span className="block text-xs text-slate-400">{phone.label}</span>
                </span>
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right parallax visual column */}
        <div className="relative flex flex-col justify-between lg:col-span-6">
          <motion.div
            style={{ y: mediaY }}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-full min-h-[340px] w-full overflow-hidden border border-[#28364D] bg-[#1B2638] lg:min-h-[460px]"
          >
            <SmartImage
              src={IMAGES.heroTools}
              alt="Organized heavy-duty forged wrenches, insulated electrical screwdrivers, brass valves, and calipers on a trade counter wall"
              fallbackLabel="Emac Tools Trade Wall"
              className="h-full w-full"
              imgClassName="object-center"
              eager
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1019]/90 via-[#0B1019]/25 to-transparent"
              aria-hidden="true"
            />

            {/* Floating steel dispatch card pinned cleanly inside bottom */}
            <motion.div
              style={{ y: cardY }}
              className="absolute inset-x-4 bottom-4 border border-[#33445E] bg-[#111926]/92 p-4 backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#28364D] pb-3">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-200">
                  Paulington Counter Dispatch
                </span>
                <span className="font-mono text-[11px] text-[#F38121]">
                  4 Core Divisions
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {QUICK_DIVISIONS.map(({ id, label, accent, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onSelectDivision(id)}
                    className="group flex cursor-pointer items-center gap-2 border border-[#28364D] bg-[#1B2638]/90 px-3 py-2 text-left transition-colors hover:border-[#F38121]"
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" style={{ color: accent }} />
                    <span className="truncate text-xs font-semibold text-slate-100 group-hover:text-white">
                      {label}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
