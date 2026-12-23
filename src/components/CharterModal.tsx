import React, { useEffect } from 'react';
import { X, ShieldCheck, Copy, Check } from 'lucide-react';
import { COMPANY_INFO, COMPANY_OBJECTS } from '../data/companyData';

interface CharterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CharterModal: React.FC<CharterModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = React.useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyCharter = async () => {
    const text = [
      `${COMPANY_INFO.name.toUpperCase()} — OBJECTS OF THE COMPANY`,
      `Established: ${COMPANY_INFO.establishedYear} | Hubs: ${COMPANY_INFO.locations.join(', ')}`,
      '',
      ...COMPANY_OBJECTS.map((o) => `${o.id}. ${o.verbatimObject}`),
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure in restricted contexts
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="charter-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[88vh] flex flex-col rounded-2xl bg-[#0F1624] border border-white/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-[#0B0F17]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 id="charter-modal-title" className="font-display text-lg sm:text-xl font-bold text-white">
                Objects of the Company — Official Charter
              </h2>
              <p className="font-mono text-xs text-slate-400">
                {COMPANY_INFO.name} · All 11 Statutory Clauses
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyCharter}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-mono text-slate-200 cursor-pointer transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy All'}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Charter Modal"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-6 space-y-4">
          {COMPANY_OBJECTS.map((obj) => (
            <div
              key={obj.id}
              className="rounded-xl bg-[#141D2F] border border-white/[0.08] p-4 space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-amber-400 uppercase">
                  Object {String(obj.id).padStart(2, '0')} · {obj.category}
                </span>
                <span className="font-mono text-[11px] text-slate-400">{obj.shortTitle}</span>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">{obj.verbatimObject}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-white/10 bg-[#0B0F17] flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-400">
          <span>Pan-India Civil, Turnkey Fuel EPC &amp; Manpower Execution</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-semibold hover:bg-amber-400 cursor-pointer"
          >
            Close Charter
          </button>
        </div>
      </div>
    </div>
  );
};
