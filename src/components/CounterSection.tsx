import { FormEvent, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Copy,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { COMPANY_INFO, DIVISIONS } from '../data/emacData';

interface CounterSectionProps {
  onCopyText: (value: string, label: string) => void;
}

interface TenderFormState {
  name: string;
  phone: string;
  company: string;
  division: string;
  message: string;
}

const INITIAL_FORM: TenderFormState = {
  name: '',
  phone: '',
  company: '',
  division: 'Multi-Division / Full BOM',
  message: '',
};

export function CounterSection({ onCopyText }: CounterSectionProps) {
  const [form, setForm] = useState<TenderFormState>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submittedText, setSubmittedText] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedPhone = form.phone.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedPhone || !trimmedMessage) {
      setError('Please enter your name, contact phone number, and required materials.');
      return;
    }

    if (trimmedPhone.replace(/\D/g, '').length < 7) {
      setError('Please provide a valid phone number so our counter team can reach you.');
      return;
    }

    setError(null);
    const formatted = [
      'EMAC TOOLS (PVT) LTD — BULK / TENDER ENQUIRY',
      `Name: ${trimmedName}`,
      `Phone: ${trimmedPhone}`,
      `Company / Site: ${form.company.trim() || 'Not specified'}`,
      `Department: ${form.division}`,
      '',
      'Materials / Tender Summary:',
      trimmedMessage,
    ].join('\n');

    setSubmittedText(formatted);
  };

  const whatsappTenderUrl = submittedText
    ? `https://wa.me/${COMPANY_INFO.phones[0].whatsapp}?text=${encodeURIComponent(
        submittedText,
      )}`
    : '#';

  return (
    <section
      id="counter"
      className="no-print border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C85A08]">
              Visit or Call the Counter
            </p>
            <h2
              className="mt-2 font-display text-4xl font-extrabold uppercase tracking-[0.01em] text-[#111926] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Mutare Trade Counter &amp; Bulk Tenders
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#475569]">
            Direct access to our Paulington sales desk for walk-in collections, site quotations,
            and institutional or contractor tender submissions.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Locator & Direct Phone Lines */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {/* Address Card */}
            <div className="border border-[#E2E8F0] bg-white p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#C85A08]">
                    Physical Trade Counter
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold uppercase text-[#111926]">
                    {COMPANY_INFO.streetAddress}
                  </h3>
                  <p className="mt-1 text-sm text-[#475569]">{COMPANY_INFO.city}</p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#FFF4EB] text-[#C85A08]">
                  <MapPin className="h-5 w-5" />
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E2E8F0] pt-4">
                <a
                  href={COMPANY_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 bg-[#111926] px-4 text-xs font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F38121] hover:text-[#111926]"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => onCopyText(COMPANY_INFO.address, 'Trade counter address')}
                  className="inline-flex h-10 cursor-pointer items-center gap-1.5 border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 text-xs font-semibold text-[#111926] transition-colors hover:border-[#111926]"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Address</span>
                </button>
              </div>
            </div>

            {/* Tap-to-call phone cards */}
            {COMPANY_INFO.phones.map((phone) => (
              <div
                key={phone.tel}
                className="flex items-center justify-between gap-4 border border-[#E2E8F0] bg-white p-5 transition-colors hover:border-[#CBD5E1]"
              >
                <a
                  href={`tel:${phone.tel}`}
                  className="group flex min-w-0 flex-1 items-center gap-4"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#111926] text-[#F38121] transition-colors group-hover:bg-[#F38121] group-hover:text-[#111926]">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-xl font-semibold tabular-nums text-[#111926] group-hover:text-[#C85A08]">
                      {phone.display}
                    </div>
                    <div className="truncate text-xs text-[#64748B]">{phone.label}</div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => onCopyText(phone.display, `Line ${phone.display}`)}
                  aria-label={`Copy ${phone.display}`}
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-[#E2E8F0] text-[#475569] transition-colors hover:border-[#111926] hover:text-[#111926]"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Right Bulk-Tender Enquiry Form */}
          <div className="border border-[#E2E8F0] bg-white p-6 sm:p-8 lg:col-span-7">
            <div className="border-b border-[#E2E8F0] pb-4">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#C85A08]">
                Contractor &amp; Procurement Desk
              </div>
              <h3 className="mt-1 font-display text-3xl font-bold uppercase text-[#111926]">
                Submit a Bulk / Tender Enquiry
              </h3>
            </div>

            {submittedText ? (
              <div className="mt-6 space-y-5">
                <div className="flex items-start gap-3 border border-[#86EFAC] bg-[#F0FDF4] p-4 text-sm text-[#14532D]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]" />
                  <div>
                    <div className="font-semibold">Enquiry formatted and ready to dispatch</div>
                    <p className="mt-1 text-xs leading-relaxed text-[#166534]">
                      Send this straight to our Paulington trade desk on WhatsApp or copy the
                      summary for your procurement email.
                    </p>
                  </div>
                </div>

                <pre className="overflow-x-auto border border-[#CBD5E1] bg-[#F8FAFC] p-4 font-mono text-xs leading-relaxed text-[#111926]">
                  {submittedText}
                </pre>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={whatsappTenderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 bg-[#F38121] px-5 text-xs font-bold uppercase tracking-[0.06em] text-[#111926] transition-colors hover:bg-[#D96B0F]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onCopyText(submittedText, 'Tender enquiry')}
                    className="inline-flex h-11 cursor-pointer items-center gap-2 border border-[#111926] bg-white px-5 text-xs font-semibold text-[#111926] transition-colors hover:bg-[#111926] hover:text-white"
                  >
                    <Copy className="h-4 w-4" />
                    <span>Copy Summary</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedText(null);
                      setForm(INITIAL_FORM);
                    }}
                    className="inline-flex h-11 cursor-pointer items-center px-4 text-xs font-medium text-[#475569] hover:text-[#111926]"
                  >
                    New enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="tender-name"
                      className="mb-1.5 block text-xs font-semibold text-[#334155]"
                    >
                      Contact Name *
                    </label>
                    <input
                      id="tender-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full name"
                      className="h-11 w-full border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 text-sm text-[#111926] transition-colors focus:border-[#111926] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F38121]/30"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="tender-phone"
                      className="mb-1.5 block text-xs font-semibold text-[#334155]"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="tender-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="e.g. 0777 000 000"
                      className="h-11 w-full border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 text-sm text-[#111926] transition-colors focus:border-[#111926] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F38121]/30"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="tender-company"
                      className="mb-1.5 block text-xs font-semibold text-[#334155]"
                    >
                      Company / Project Site
                    </label>
                    <input
                      id="tender-company"
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Optional"
                      className="h-11 w-full border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 text-sm text-[#111926] transition-colors focus:border-[#111926] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F38121]/30"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="tender-division"
                      className="mb-1.5 block text-xs font-semibold text-[#334155]"
                    >
                      Primary Division
                    </label>
                    <select
                      id="tender-division"
                      value={form.division}
                      onChange={(e) => setForm({ ...form, division: e.target.value })}
                      className="h-11 w-full border border-[#CBD5E1] bg-[#F8FAFC] px-3 text-sm text-[#111926] transition-colors focus:border-[#111926] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F38121]/30"
                    >
                      <option>Multi-Division / Full BOM</option>
                      {DIVISIONS.map((d) => (
                        <option key={d.id} value={d.title}>
                          {d.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="tender-message"
                    className="mb-1.5 block text-xs font-semibold text-[#334155]"
                  >
                    Required Quantities &amp; Specifications *
                  </label>
                  <textarea
                    id="tender-message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="List items, pipe/cable sizes, PPE quantities, or tender reference details..."
                    className="w-full resize-none border border-[#CBD5E1] bg-[#F8FAFC] p-3.5 text-sm text-[#111926] transition-colors focus:border-[#111926] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F38121]/30"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-semibold text-[#B91C1C]">
                    {error}
                  </p>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 bg-[#F38121] px-6 text-xs font-bold uppercase tracking-[0.07em] text-[#111926] transition-colors hover:bg-[#D96B0F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111926]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Prepare Tender Enquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
