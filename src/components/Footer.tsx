import React from 'react';
import { BrandMark } from './Navbar';
import { COMPANY_INFO } from '../data/companyData';
import { Mail, Phone, MapPin, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onOpenCharter: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenCharter }) => {
  return (
    <footer className="bg-[#070A10] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <BrandMark className="w-10 h-10" />
              <div>
                <div className="font-display font-bold text-lg text-white">
                  {COMPANY_INFO.name}
                </div>
                <div className="font-mono text-[11px] uppercase tracking-widest text-amber-400">
                  Est. {COMPANY_INFO.establishedYear} · {COMPANY_INFO.completedProjects}+ Completed ·{' '}
                  {COMPANY_INFO.ongoingProjects} Ongoing
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              Comprehensive civil construction, turnkey OMC fuel/CNG/LPG/EV retail stations with PESO &amp; Fire
              clearances, industrial sheds, MEP, roads, materials trading, PMC, and labour contracts across India.
            </p>
            <button
              type="button"
              onClick={onOpenCharter}
              className="inline-flex items-center gap-2 text-xs font-mono text-amber-400 hover:text-amber-300 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              Inspect All 11 Company Charter Objects
            </button>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-white">Navigation</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#top" className="hover:text-amber-400 transition-colors">
                  Overview
                </a>
              </li>
              <li>
                <a href="#fuel-epc" className="hover:text-amber-400 transition-colors">
                  Fuel &amp; EV Turnkey EPC
                </a>
              </li>
              <li>
                <a href="#capabilities" className="hover:text-amber-400 transition-colors">
                  11 Capabilities
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-amber-400 transition-colors">
                  Portfolio (50+ / 9 Live)
                </a>
              </li>
              <li>
                <a href="#locations" className="hover:text-amber-400 transition-colors">
                  Hyderabad &amp; Bangalore
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-white">Contact &amp; Hubs</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="font-mono text-xs text-slate-300 hover:text-amber-400 break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div className="font-mono text-xs space-y-1">
                  <div>
                    <a href={`tel:${COMPANY_INFO.phones[0].raw}`} className="hover:text-amber-400">
                      {COMPANY_INFO.phones[0].display}
                    </a>
                  </div>
                  <div>
                    <a href={`tel:${COMPANY_INFO.phones[1].raw}`} className="hover:text-amber-400">
                      {COMPANY_INFO.phones[1].display}
                    </a>
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>Hyderabad &amp; Bangalore · Pan-India Operations</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <span>
            © {COMPANY_INFO.establishedYear} {COMPANY_INFO.name}. All rights reserved.
          </span>
          <span>Civil Infrastructure · Turnkey Fuel EPC · PESO Statutory Liaison · Labour Contracts</span>
        </div>
      </div>
    </footer>
  );
};
