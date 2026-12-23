import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface NavbarProps {
  onOpenCharter: () => void;
}

export const BrandMark: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect x="2" y="2" width="44" height="44" rx="8" fill="#0F172A" stroke="#D97706" strokeWidth="1.5" />
    {/* Structural Truss / Architectural Monolith */}
    <path d="M11 36V14L24 8L37 14V36" stroke="#F8FAFC" strokeWidth="2.2" strokeLinecap="square" />
    <path d="M11 22H37" stroke="#D97706" strokeWidth="2" />
    <path d="M18 36V22M30 36V22" stroke="#94A3B8" strokeWidth="1.6" />
    <path d="M24 8V36" stroke="#D97706" strokeWidth="2.2" />
    <path d="M8 36H40" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const Navbar: React.FC<NavbarProps> = ({ onOpenCharter }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'Fuel & EV EPC', href: '#fuel-epc' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Hubs', href: '#locations' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B0F17]/92 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-black/40'
          : 'bg-gradient-to-b from-[#0B0F17]/90 via-[#0B0F17]/60 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand */}
          <a href="#top" className="flex items-center gap-3.5 group">
            <BrandMark className="w-10 h-10 transition-transform duration-300 group-hover:scale-105" />
            <div className="flex flex-col">
              <span className="font-display font-bold text-base sm:text-lg tracking-tight text-white leading-none">
                BHUWANESHWARI NS
              </span>
              <span className="font-mono text-[10px] tracking-[0.22em] text-amber-400 uppercase mt-1">
                Constructions · Est. {COMPANY_INFO.establishedYear}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenCharter}
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-slate-300 hover:text-white border border-white/15 hover:border-amber-500/50 rounded-full px-3 py-1.5 transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              11 Objects Charter
            </button>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={`tel:${COMPANY_INFO.phones[0].raw}`}
              className="hidden xl:inline-flex items-center gap-2 text-xs font-mono text-slate-300 hover:text-amber-300 px-3 py-2 rounded-lg border border-white/10 bg-white/[0.03] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              {COMPANY_INFO.phones[0].display}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm px-4 py-2.5 rounded-lg transition-all shadow-lg shadow-amber-500/20"
            >
              Request Quote
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2 rounded-lg border border-white/10 text-slate-200 hover:bg-white/5"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0F1521]/98 backdrop-blur-xl border-t border-white/10 px-4 py-6 space-y-4">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-lg text-base font-medium text-slate-200 hover:bg-white/5 hover:text-amber-400"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCharter();
              }}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-left text-sm font-mono text-amber-300 bg-amber-500/10 border border-amber-500/20"
            >
              <ShieldCheck className="w-4 h-4" />
              View Official 11 Objects Charter
            </button>
          </div>
          <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
            <a
              href={`tel:${COMPANY_INFO.phones[0].raw}`}
              className="flex items-center justify-center gap-2 py-2.5 rounded-lg border border-white/10 text-sm font-mono text-slate-200"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              {COMPANY_INFO.phones[0].display}
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 py-3 rounded-lg bg-amber-500 text-slate-950 font-semibold text-sm"
            >
              Request EPC Quote
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
