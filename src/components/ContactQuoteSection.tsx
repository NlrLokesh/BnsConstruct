import React, { useState } from 'react';
import { Phone, Mail, MapPin, Copy, Check, Send, ExternalLink } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

const SCOPE_OPTIONS = [
  'Civil Construction (Residential / Commercial / Industrial Shed)',
  'Turnkey Fuel / CNG / LPG / EV Station EPC (incl. PESO & Fire)',
  'Compound Walls, Boundary & Retaining Structures',
  'Renovation, Retrofitting & Structural Maintenance',
  'Roads, Forecourt Paving, Drainage & MEP Works',
  'Building Materials, Cement, Steel & Machinery Supply',
  'PMC, Structural Design, Estimation & Supervision',
  'Joint Venture / OMC Consortium Collaboration',
  'Skilled Labour Contract & Manpower Supply',
];

export const ContactQuoteSection: React.FC = () => {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Hyderabad');
  const [scope, setScope] = useState(SCOPE_OPTIONS[1]);
  const [notes, setNotes] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const copyText = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const formattedRfq = `Project Inquiry — ${COMPANY_INFO.name}
Client Name: ${name || '[Not specified]'}
Organization: ${organization || '[Individual / Corporate]'}
Phone: ${phone || '[Not specified]'}
Target Location: ${city}
Selected Division: ${scope}
Project Notes / Scale: ${notes || '[To be discussed]'}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `Project RFQ: ${scope} — ${city}`
  )}&body=${encodeURIComponent(formattedRfq)}`;

  return (
    <section id="contact" className="relative py-24 bg-[#0B0F17] text-slate-100 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left: Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 font-mono text-xs uppercase tracking-widest">
                Direct Engineering Desk
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Initiate Your Project or Tender Discussion
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Reach our Hyderabad and Bangalore offices directly for turnkey EPC bids, civil contracts, PESO
                fuel station clearances, material supply, or skilled labour deployment.
              </p>
            </div>

            <div className="space-y-3">
              {/* Email Card */}
              <div className="rounded-xl bg-[#111827] border border-white/10 p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="p-2.5 rounded-lg bg-amber-500/15 text-amber-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] uppercase text-slate-400">Official Email</div>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-sm font-mono text-white hover:text-amber-300 truncate block"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyText('email', COMPANY_INFO.email)}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 cursor-pointer shrink-0"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Phone Cards */}
              {COMPANY_INFO.phones.map((p, idx) => (
                <div
                  key={p.raw}
                  className="rounded-xl bg-[#111827] border border-white/10 p-4 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="p-2.5 rounded-lg bg-amber-500/15 text-amber-400 shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-mono text-[11px] uppercase text-slate-400">
                        Direct Contact {idx === 0 ? 'I' : 'II'}
                      </div>
                      <a href={`tel:${p.raw}`} className="text-base font-mono font-semibold text-white hover:text-amber-300">
                        {p.display}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(p.raw, p.display)}
                    aria-label={`Copy phone ${p.display}`}
                    className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 cursor-pointer"
                  >
                    {copiedField === p.raw ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              ))}

              {/* Locations Card */}
              <div className="rounded-xl bg-[#111827] border border-white/10 p-4 flex items-center gap-3.5">
                <div className="p-2.5 rounded-lg bg-amber-500/15 text-amber-400 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase text-slate-400">Operational Hubs</div>
                  <div className="text-sm font-medium text-white">
                    Hyderabad &amp; Bangalore · Service Across India
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive RFQ Scope Builder */}
          <div className="lg:col-span-7 rounded-2xl bg-[#111827] border border-white/12 p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <div>
                <h3 className="font-display text-xl font-bold text-white">Interactive Project Scope &amp; RFQ Builder</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Configure your requirement to dispatch directly via email or copy a structured tender brief.
                </p>
              </div>
              <span className="font-mono text-xs text-amber-400 hidden sm:inline">EST. 2026</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="rfq-name" className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="rfq-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rajesh Kumar"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0F17] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div>
                  <label htmlFor="rfq-org" className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                    Company / OMC / Entity
                  </label>
                  <input
                    id="rfq-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g. Private Developer / Petroleum Dealership"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0F17] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="rfq-phone" className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                    Contact Number *
                  </label>
                  <input
                    id="rfq-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0F17] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div>
                  <label htmlFor="rfq-city" className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                    Project City / Region
                  </label>
                  <input
                    id="rfq-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Hyderabad, Bangalore, or Pan-India location"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0F17] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="rfq-scope" className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                  Primary Work Division (Objects 01–11)
                </label>
                <select
                  id="rfq-scope"
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0F17] border border-white/15 text-sm text-white focus:outline-none focus:border-amber-400"
                >
                  {SCOPE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="rfq-notes" className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                  Site Area, Timeline or Specific Requirements
                </label>
                <textarea
                  id="rfq-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share plot size, fuel station type (Petrol/CNG/EV), PESO requirement, warehouse span, or labour strength needed..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0F17] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm cursor-pointer transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Generate Inquiry Brief
                </button>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white text-sm font-medium transition-colors"
                >
                  Open in Email Client
                  <ExternalLink className="w-4 h-4 text-amber-400" />
                </a>
                <button
                  type="button"
                  onClick={() => copyText('rfq', formattedRfq)}
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-white/10 text-xs font-mono text-slate-300 hover:text-white cursor-pointer"
                >
                  {copiedField === 'rfq' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {copiedField === 'rfq' ? 'Brief Copied' : 'Copy RFQ Text'}
                </button>
              </div>
            </form>

            {submitted && (
              <div className="mt-5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-emerald-300 uppercase">
                    ✓ Inquiry Brief Ready
                  </span>
                  <a
                    href={mailtoHref}
                    className="font-mono text-xs text-amber-300 underline hover:text-amber-200"
                  >
                    Send to {COMPANY_INFO.email} →
                  </a>
                </div>
                <pre className="text-xs font-mono text-slate-300 whitespace-pre-wrap bg-[#0B0F17]/80 p-3 rounded-lg border border-white/10">
                  {formattedRfq}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
