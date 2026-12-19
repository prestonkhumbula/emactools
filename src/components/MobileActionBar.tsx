import { FileText, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/emacData';

interface MobileActionBarProps {
  quoteCount: number;
  onOpenQuote: () => void;
}

export function MobileActionBar({ quoteCount, onOpenQuote }: MobileActionBarProps) {
  return (
    <div className="no-print fixed inset-x-0 bottom-0 z-30 grid h-14 grid-cols-2 border-t border-[#28364D] bg-[#0B1019] md:hidden">
      <a
        href={`tel:${COMPANY_INFO.phones[0].tel}`}
        className="flex items-center justify-center gap-2 border-r border-[#28364D] text-xs font-bold uppercase tracking-[0.06em] text-white active:bg-[#1B2638]"
      >
        <Phone className="h-4 w-4 text-[#F38121]" />
        <span>Call Counter</span>
      </a>
      <button
        type="button"
        onClick={onOpenQuote}
        className="flex cursor-pointer items-center justify-center gap-2 bg-[#F38121] text-xs font-bold uppercase tracking-[0.06em] text-[#111926] active:bg-[#D96B0F]"
      >
        <FileText className="h-4 w-4" />
        <span className="tabular-nums">Quote List ({quoteCount})</span>
      </button>
    </div>
  );
}
