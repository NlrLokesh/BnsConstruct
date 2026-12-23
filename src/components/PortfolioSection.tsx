import React, { useState } from 'react';
import { Activity, Award, MapPin, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO, PORTFOLIO_DIVISIONS, PortfolioDivision } from '../data/companyData';

type FilterTab = 'All' | 'Completed Track Record' | 'Ongoing Execution';

export const PortfolioSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FilterTab>('All');

  const divisions = PORTFOLIO_DIVISIONS.filter((d) => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Completed Track Record') return d.completedCount > 0;
    return d.ongoingCount > 0;
  });

  const handleImgFallback = (e: React.SyntheticEvent<HTMLImageElement>, div: PortfolioDivision) => {
    if (div.id === 'commercial-res-div') {
      e.currentTarget.src = './images/hero-infrastructure.jpg';
    }
  };

  return (
    <section id="portfolio" className="relative py-24 bg-[#0B0F17] text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-amber-400 font-mono text-xs uppercase tracking-widest">
              <Award className="w-3.5 h-3.5" />
              Proven Execution Record
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              {COMPANY_INFO.completedProjects}+ Completed Projects &amp;{' '}
              <span className="text-amber-400">{COMPANY_INFO.ongoingProjects} Active Ongoing Sites</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Portfolio distribution across our four core delivery verticals serving private developers, corporate
              enterprises, Oil Marketing Companies (OMCs), and government agencies across India.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 bg-[#111827] p-1.5 rounded-xl border border-white/10">
            {(['All', 'Completed Track Record', 'Ongoing Execution'] as FilterTab[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-3.5 py-2 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                  activeTab === tab
                    ? 'bg-amber-500 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {tab === 'All'
                  ? 'All Divisions'
                  : tab === 'Completed Track Record'
                  ? `Completed (${COMPANY_INFO.completedProjects}+)`
                  : `Ongoing (${COMPANY_INFO.ongoingProjects})`}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Distribution Bar */}
        <div className="rounded-2xl bg-[#111827] border border-white/10 p-5 sm:p-6 mb-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-2.5">
              <Activity className="w-4 h-4 text-amber-400" />
              <span className="font-mono text-xs uppercase tracking-wider text-slate-300">
                Portfolio Mix Across 50 Completed &amp; 9 Ongoing Mandates
              </span>
            </div>
            <span className="font-mono text-xs text-emerald-400">
              ● 9 Active Sites in Execution (HYD · BLR · Pan-India)
            </span>
          </div>

          <div className="w-full h-3 rounded-full overflow-hidden flex bg-slate-800">
            <div className="bg-amber-500 h-full" style={{ width: '36%' }} title="Fuel & EV EPC (36%)" />
            <div className="bg-sky-500 h-full" style={{ width: '28%' }} title="Commercial & Residential (28%)" />
            <div className="bg-emerald-500 h-full" style={{ width: '20%' }} title="Industrial & Warehousing (20%)" />
            <div className="bg-slate-400 h-full" style={{ width: '16%' }} title="Roads, Walls & MEP (16%)" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 text-xs font-mono">
            <div className="flex items-center gap-2 text-slate-300">
              <span className="w-2.5 h-2.5 rounded-sm bg-amber-500" />
              Fuel &amp; EV EPC: 18 Done · 4 Live
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <span className="w-2.5 h-2.5 rounded-sm bg-sky-500" />
              Commercial/Res: 14 Done · 2 Live
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" />
              Industrial Sheds: 10 Done · 2 Live
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <span className="w-2.5 h-2.5 rounded-sm bg-slate-400" />
              Site/Roads/MEP: 8 Done · 1 Live
            </div>
          </div>
        </div>

        {/* Division Cards */}
        <div className="grid md:grid-cols-2 gap-7">
          {divisions.map((div) => (
            <article
              key={div.id}
              className="group rounded-2xl bg-[#111827] border border-white/10 overflow-hidden hover:border-amber-500/45 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={div.image}
                  alt={div.title}
                  onError={(e) => handleImgFallback(e, div)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-[#111827]/35 to-transparent" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-slate-950/85 backdrop-blur border border-white/15 text-amber-300">
                    {div.code} · {div.category}
                  </span>
                  <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-emerald-500/20 backdrop-blur border border-emerald-400/30 text-emerald-300">
                    {div.ongoingCount} Ongoing
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-mono text-slate-300 mb-1">
                      <MapPin className="w-3.5 h-3.5 text-amber-400" />
                      {div.corridor}
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">{div.title}</h3>
                  </div>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <p className="text-sm text-slate-300 leading-relaxed">{div.summary}</p>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {div.scopeTags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-4 text-xs font-mono">
                      <span className="text-white font-semibold">{div.completedCount} Completed</span>
                      <span className="text-slate-600">|</span>
                      <span className="text-amber-400 font-semibold">{div.ongoingCount} Ongoing</span>
                    </div>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1 text-xs font-mono text-amber-400 hover:text-amber-300"
                    >
                      Discuss Similar Scope
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
