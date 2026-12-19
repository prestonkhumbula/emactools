import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Layers, ShieldCheck, Truck } from 'lucide-react';
import { IMAGES } from '../data/emacData';
import { AnimatedCounter } from './AnimatedCounter';
import { SmartImage } from './SmartImage';

const AUTHORITY_METRICS = [
  { value: 4, suffix: '', label: 'Core Trade Divisions', sub: 'Plumbing, Electrical, Building, PPE' },
  { value: 12, suffix: '+', label: 'Catalogue Reference Lines', sub: 'Direct SKU-indexed requisition' },
  { value: 2, suffix: '', label: 'Direct Counter Lines', sub: '0777 038 035 & 0775 288 993' },
  { value: 1, suffix: '', label: 'Paulington Trade Depot', sub: '12 Edison Sithole, Mutare' },
];

const TRADE_STANDARDS = [
  {
    Icon: ShieldCheck,
    title: 'Site-Grade Specifications',
    body: 'Valves, switchgear, structural fasteners, and PPE stocked for real job-site pressure, load, and impact requirements.',
  },
  {
    Icon: Layers,
    title: 'Consolidated Multi-Division Supply',
    body: 'Source plumbing fittings, electrical cabling, building hardware, and crew safety gear on a single Bill of Materials.',
  },
  {
    Icon: Truck,
    title: 'Built for Counter Speed & Bulk Orders',
    body: 'Send your requisition ahead via WhatsApp so our Paulington desk can price, pick, and prepare your load for pickup or Mutare dispatch.',
  },
];

export function AuthoritySection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="supply-standards"
      className="no-print relative overflow-hidden border-b border-[#28364D] bg-[#111926] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial standards column */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#F38121]">
                Practical Trade Standards
              </p>
              <h2
                className="mt-2 font-display text-4xl font-extrabold uppercase tracking-[0.01em] text-white sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                Supplied by People Who Know the Fitting
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                When a contractor walks up to the counter or calls from a Mutare site, they need
                exact thread sizes, rated cable gauges, and durable protective gear — without
                waiting through layers of red tape.
              </p>
            </div>

            <div className="mt-8 space-y-5 border-t border-[#28364D] pt-8">
              {TRADE_STANDARDS.map(({ Icon, title, body }, idx) => (
                <motion.div
                  key={title}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex items-start gap-4"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-[#28364D] bg-[#1B2638] text-[#F38121]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-white">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-300">{body}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right warehouse / counter image column */}
          <div className="flex flex-col lg:col-span-6">
            <div className="relative flex-1 overflow-hidden border border-[#28364D] bg-[#1B2638] min-h-[300px]">
              <SmartImage
                src={IMAGES.tradeCounter}
                alt="Clean modern industrial hardware warehouse racking and wholesale trade counter"
                fallbackLabel="Emac Tools Paulington Depot"
                className="h-full w-full"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1019]/85 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-5 bottom-5 flex items-center gap-2.5 font-mono text-xs text-slate-200">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F38121]" />
                <span>Consolidated trade counter &amp; bulk requisition desk in Mutare</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column animated metrics strip */}
        <div className="mt-12 grid grid-cols-2 gap-px border border-[#28364D] bg-[#28364D] lg:grid-cols-4">
          {AUTHORITY_METRICS.map((metric) => (
            <div key={metric.label} className="bg-[#1B2638] px-5 py-6 sm:px-7 sm:py-7">
              <div className="font-display text-4xl font-extrabold leading-none text-[#F38121] sm:text-5xl">
                <AnimatedCounter value={metric.value} suffix={metric.suffix} />
              </div>
              <div className="mt-2 text-sm font-semibold text-white">{metric.label}</div>
              <div className="mt-1 font-mono text-[11px] text-slate-400">{metric.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
