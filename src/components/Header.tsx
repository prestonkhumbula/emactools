import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import {
  Check,
  Copy,
  FileText,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/emacData';
import { EmacLogo } from './EmacLogo';

interface HeaderProps {
  quoteCount: number;
  onOpenQuote: () => void;
  onCopyText: (value: string, label: string) => void;
}

const NAV_LINKS = [
  { href: '#divisions', label: 'Divisions' },
  { href: '#catalogue', label: 'Catalogue' },
  { href: '#supply-standards', label: 'Standards' },
  { href: '#counter', label: 'Counter' },
];

export function Header({ quoteCount, onOpenQuote, onCopyText }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopy = (display: string, tel: string) => {
    onCopyText(display, `Line ${display}`);
    setCopiedPhone(tel);
    window.setTimeout(() => {
      setCopiedPhone((current) => (current === tel ? null : current));
    }, 1800);
  };

  return (
    <div className="no-print sticky top-0 z-40">
      {/* Top utility strip — desktop & tablet */}
      <div className="hidden border-b border-[#1E293B] bg-[#0B1019] text-slate-300 sm:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2 font-mono text-[11px] font-medium tracking-wide text-slate-300">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F38121]" />
            <span className="truncate">{COMPANY_INFO.address}</span>
          </div>

          <div className="flex shrink-0 items-center gap-5 font-mono text-[11px]">
            {COMPANY_INFO.phones.map((phone) => (
              <div key={phone.tel} className="flex items-center gap-1.5">
                <a
                  href={`tel:${phone.tel}`}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-slate-100 transition-colors hover:text-[#F38121]"
                >
                  <Phone className="h-3 w-3 text-[#F38121]" />
                  <span>{phone.display}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(phone.display, phone.tel)}
                  aria-label={`Copy phone number ${phone.display}`}
                  title={`Copy ${phone.display}`}
                  className="inline-flex h-5 w-5 items-center justify-center rounded text-slate-400 transition-colors hover:bg-[#1B2638] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F38121]"
                >
                  {copiedPhone === phone.tel ? (
                    <Check className="h-3 w-3 text-[#22C55E]" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Primary 3-zone sticky navbar */}
      <header
        className={`relative border-b border-[#28364D] bg-[#111926]/98 backdrop-blur-md transition-[height,box-shadow] duration-200 ${
          scrolled ? 'shadow-lg shadow-black/25' : ''
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 transition-all duration-200 sm:px-6 lg:px-8 ${
            scrolled ? 'h-16' : 'h-[72px]'
          }`}
        >
          {/* Zone 1: Brand mark */}
          <a
            href="#top"
            className="shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F38121]"
            aria-label="Emac Tools (Pvt) Ltd Home"
          >
            <EmacLogo variant="horizontal-dark" />
          </a>

          {/* Zone 2: Concise single-line navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative shrink-0 whitespace-nowrap py-1 text-sm font-medium text-slate-200 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F38121]"
              >
                {link.label}
                <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[#F38121] transition-transform duration-200 ease-out group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action + mobile menu trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <motion.button
              type="button"
              onClick={onOpenQuote}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 450, damping: 28 }}
              className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap bg-[#F38121] px-4 text-xs font-bold uppercase tracking-[0.06em] text-[#111926] transition-colors hover:bg-[#D96B0F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-5"
            >
              <FileText className="h-4 w-4 shrink-0" />
              <span>Quote List</span>
              <motion.span
                key={quoteCount}
                initial={{ scale: 0.75, opacity: 0.7 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 520, damping: 22 }}
                className="font-mono text-xs font-semibold tabular-nums"
              >
                ({quoteCount})
              </motion.span>
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#28364D] bg-[#1B2638] text-white transition-colors hover:border-[#F38121] md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* 3px Safety Orange scroll-progress bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-[#F38121]"
        />
      </header>

      {/* Mobile navigation dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            aria-label="Mobile navigation"
            className="border-b border-[#28364D] bg-[#0B1019] px-4 py-4 shadow-xl md:hidden"
          >
            <div className="flex flex-col divide-y divide-[#1B2638]">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-base font-medium text-slate-100 transition-colors hover:text-[#F38121]"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-4 flex flex-col gap-2 border-t border-[#1B2638] pt-4 font-mono text-xs text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F38121]" />
                <span>{COMPANY_INFO.address}</span>
              </div>
              <div className="mt-1 flex flex-wrap gap-4">
                {COMPANY_INFO.phones.map((phone) => (
                  <a
                    key={phone.tel}
                    href={`tel:${phone.tel}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#F38121]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{phone.display}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
