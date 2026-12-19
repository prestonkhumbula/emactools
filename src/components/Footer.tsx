import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, DIVISIONS, DivisionId } from '../data/emacData';
import { EmacLogo } from './EmacLogo';

interface FooterProps {
  onSelectDivision: (divisionId: DivisionId) => void;
}

export function Footer({ onSelectDivision }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print bg-[#0B1019] pb-20 text-slate-300 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="flex flex-col items-start md:col-span-4">
            <EmacLogo variant="stacked-dark" className="items-start text-left" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">
              Hardware and industrial trade supply serving contractors, builders, plumbers,
              electricians, and industrial workshops across Mutare.
            </p>
          </div>

          {/* Divisions */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white">
              Divisions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {DIVISIONS.map((d) => (
                <li key={d.id}>
                  <button
                    type="button"
                    onClick={() => onSelectDivision(d.id)}
                    className="cursor-pointer text-slate-400 transition-colors hover:text-[#F38121]"
                  >
                    {d.index}. {d.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white">
              Navigate
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#divisions" className="text-slate-400 transition-colors hover:text-white">
                  Divisions
                </a>
              </li>
              <li>
                <a href="#catalogue" className="text-slate-400 transition-colors hover:text-white">
                  Catalogue
                </a>
              </li>
              <li>
                <a
                  href="#supply-standards"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  Standards
                </a>
              </li>
              <li>
                <a href="#counter" className="text-slate-400 transition-colors hover:text-white">
                  Trade Counter
                </a>
              </li>
            </ul>
          </div>

          {/* Verified address & lines */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white">
              Paulington Counter
            </h3>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F38121]" />
                <span>{COMPANY_INFO.address}</span>
              </div>
              {COMPANY_INFO.phones.map((phone) => (
                <a
                  key={phone.tel}
                  href={`tel:${phone.tel}`}
                  className="flex items-center gap-2.5 font-mono text-sm tabular-nums text-white transition-colors hover:text-[#F38121]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#F38121]" />
                  <span>{phone.display}</span>
                </a>
              ))}
              <a
                href={COMPANY_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 pt-1 font-mono text-xs text-[#F38121] hover:underline"
              >
                <span>Get Directions</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#1E293B] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {year} {COMPANY_INFO.name}. All rights reserved.</p>
          <p className="font-mono text-[11px]">{COMPANY_INFO.address}</p>
        </div>
      </div>
    </footer>
  );
}
