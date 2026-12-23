import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Compass, Layers, MapPin, Shield } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface AnimatedStatProps {
  target: number;
  suffix?: string;
  padZero?: boolean;
}

const AnimatedStat: React.FC<AnimatedStatProps> = ({ target, suffix = '', padZero = false }) => {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 900;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setVal(target);
        clearInterval(timer);
      } else {
        setVal(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  const formatted = padZero && val < 10 ? `0${val}` : `${val}`;
  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
};

interface HeroSectionProps {
  onOpenCharter: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenCharter }) => {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-10 overflow-hidden bg-[#0B0F17]"
    >
      {/* Background Architectural Photograph */}
      <div className="absolute inset-0 z-0">
        <img
          src="./images/hero-infrastructure.jpg"
          alt="Bhuwaneshwari NS Constructions monumental architectural complex at twilight"
          className="w-full h-full object-cover object-center opacity-45 scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F17] via-[#0B0F17]/88 to-[#0B0F17]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-transparent to-[#0B0F17]/75" />
        <div className="absolute inset-0 bg-blueprint-grid opacity-70" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-auto py-12 lg:py-16">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-7">
            {/* Eyebrow Badges */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 font-mono text-xs tracking-widest uppercase">
                <span className="relative flex h-2 w-2">
                  <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-amber-400" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
                </span>
                Est. {COMPANY_INFO.establishedYear} · Pan-India Execution
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-slate-300 font-mono text-xs">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                Hyderabad &amp; Bangalore
              </span>
            </div>

            {/* Monumental Headline */}
            <div className="space-y-4">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[4.1rem] font-bold tracking-tight text-white leading-[1.06]">
                Precision Civil Infrastructure &amp;{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400">
                  Turnkey Fuel EPC
                </span>{' '}
                Across India.
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-2xl leading-relaxed">
                <strong className="text-white font-semibold">Bhuwaneshwari NS Constructions</strong> delivers
                high-precision commercial complexes, industrial sheds, residential developments, and OMC-grade
                petrol, CNG, LPG &amp; EV retail outlets—complete with PESO &amp; Fire statutory approvals,
                MEP engineering, roads, materials, and skilled labour mobilization.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#capabilities"
                className="inline-flex items-center gap-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold px-6 py-3.5 rounded-xl transition-all shadow-xl shadow-amber-500/20"
              >
                Explore 11 Core Capabilities
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#fuel-epc"
                className="inline-flex items-center gap-2.5 bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-white font-medium px-6 py-3.5 rounded-xl backdrop-blur-md transition-all"
              >
                <Compass className="w-4 h-4 text-amber-400" />
                Fuel &amp; EV Station EPC
              </a>
              <button
                type="button"
                onClick={onOpenCharter}
                className="inline-flex items-center gap-2 text-sm font-mono text-slate-300 hover:text-amber-300 underline underline-offset-4 decoration-white/20 hover:decoration-amber-400 px-2 py-2 cursor-pointer transition-colors"
              >
                Read Official Charter
              </button>
            </div>

            {/* Key Value Pillars */}
            <div className="grid sm:grid-cols-3 gap-3 pt-4 max-w-2xl">
              {[
                'PESO & Fire Dept. Approvals',
                'Private, Corporate & Govt. Works',
                'Turnkey EPC & Labour Contracts',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-xs font-medium text-slate-300 bg-white/[0.03] border border-white/[0.08] rounded-lg px-3 py-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Architectural Executive Card */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl bg-[#111827]/85 backdrop-blur-xl border border-white/12 p-6 shadow-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-amber-400">
                    Corporate Dossier
                  </p>
                  <h2 className="font-display text-lg font-semibold text-white mt-0.5">
                    BNS Execution Snapshot
                  </h2>
                </div>
                <Shield className="w-7 h-7 text-amber-400/90" />
              </div>

              <div className="space-y-3.5 text-sm">
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-slate-400">Completed Portfolio</span>
                  <span className="font-mono font-semibold text-white">50+ Projects</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-slate-400">Active Ongoing Sites</span>
                  <span className="font-mono font-semibold text-amber-400">09 Sites Live</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-slate-400">Operating Hubs</span>
                  <span className="font-mono font-medium text-slate-200">Hyderabad · Bangalore</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-slate-400">Statutory Niche</span>
                  <span className="font-mono font-medium text-slate-200">PESO · Fire · OMC EPC</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-slate-400">Incorporated / Est.</span>
                  <span className="font-mono font-semibold text-white">2026</span>
                </div>
              </div>

              <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300">
                  <Layers className="w-4 h-4" />
                  Direct Desk
                </div>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="block text-xs font-mono text-white hover:text-amber-300 truncate transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
                <div className="flex flex-wrap gap-3 text-xs font-mono text-slate-300 pt-1">
                  <a href={`tel:${COMPANY_INFO.phones[0].raw}`} className="hover:text-amber-300">
                    {COMPANY_INFO.phones[0].display}
                  </a>
                  <span className="text-slate-600">|</span>
                  <a href={`tel:${COMPANY_INFO.phones[1].raw}`} className="hover:text-amber-300">
                    {COMPANY_INFO.phones[1].display}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Telemetry Bar */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 rounded-2xl bg-[#111827]/80 backdrop-blur-xl border border-white/10 p-5">
          <div className="border-r border-white/10 pr-3">
            <div className="font-display text-3xl sm:text-4xl font-bold text-white">
              <AnimatedStat target={COMPANY_INFO.completedProjects} suffix="+" />
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-amber-400 mt-1">
              Projects Completed
            </div>
          </div>
          <div className="lg:border-r border-white/10 pr-3">
            <div className="font-display text-3xl sm:text-4xl font-bold text-amber-400">
              <AnimatedStat target={COMPANY_INFO.ongoingProjects} padZero />
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-slate-300 mt-1">
              Ongoing Active Sites
            </div>
          </div>
          <div className="border-r border-white/10 pr-3">
            <div className="font-display text-3xl sm:text-4xl font-bold text-white">
              <AnimatedStat target={COMPANY_INFO.totalObjects} />
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mt-1">
              Chartered Divisions
            </div>
          </div>
          <div className="lg:border-r border-white/10 pr-3">
            <div className="font-display text-3xl sm:text-4xl font-bold text-white">2026</div>
            <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mt-1">
              Year Established
            </div>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <div className="font-display text-2xl sm:text-3xl font-bold text-white">HYD · BLR</div>
            <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mt-1">
              Dual Regional Hubs
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
