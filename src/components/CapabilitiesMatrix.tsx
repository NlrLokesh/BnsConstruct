import React, { useState } from 'react';
import {
  Building2,
  Fuel,
  ShieldAlert,
  Wrench,
  Route,
  Package,
  Compass,
  Handshake,
  Layers,
  HardHat,
  Check,
  FileText,
  Search,
} from 'lucide-react';
import { COMPANY_OBJECTS, CompanyObjectItem } from '../data/companyData';

interface CapabilitiesMatrixProps {
  onOpenCharter: () => void;
}

const CATEGORIES: Array<'All' | CompanyObjectItem['category']> = [
  'All',
  'Civil & Industrial',
  'Fuel & Energy EPC',
  'Site, MEP & Materials',
  'PMC, JV & Labour',
];

const getObjectIcon = (id: number) => {
  switch (id) {
    case 1:
      return Building2;
    case 2:
      return Fuel;
    case 3:
      return ShieldAlert;
    case 4:
      return ShieldAlert;
    case 5:
      return Wrench;
    case 6:
      return Route;
    case 7:
      return Package;
    case 8:
      return Compass;
    case 9:
      return Handshake;
    case 10:
      return Layers;
    case 11:
      return HardHat;
    default:
      return Building2;
  }
};

export const CapabilitiesMatrix: React.FC<CapabilitiesMatrixProps> = ({ onOpenCharter }) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | CompanyObjectItem['category']>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = COMPANY_OBJECTS.filter((obj) => {
    const matchesCat = selectedCategory === 'All' || obj.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      obj.title.toLowerCase().includes(q) ||
      obj.summary.toLowerCase().includes(q) ||
      obj.deliverables.some((d) => d.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  return (
    <section id="capabilities" className="relative py-24 bg-[#F8F7F4] text-slate-900 overflow-hidden">
      <div className="absolute inset-0 bg-blueprint-grid-light opacity-75 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-600/30 text-amber-800 font-mono text-xs uppercase tracking-widest">
              11 Chartered Objects of the Company
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950">
              Complete Construction, Energy &amp; Infrastructure Capabilities
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenCharter}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-sm font-medium transition-colors shadow-lg cursor-pointer"
            >
              <FileText className="w-4 h-4 text-amber-400" />
              View Verbatim 11 Objects Charter
            </button>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-stone-300/80">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const count =
                cat === 'All'
                  ? COMPANY_OBJECTS.length
                  : COMPANY_OBJECTS.filter((o) => o.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-slate-950 text-white shadow-md'
                      : 'bg-white text-slate-700 border border-stone-300 hover:border-amber-500'
                  }`}
                >
                  {cat}{' '}
                  <span className={`font-mono text-xs ml-1 ${active ? 'text-amber-400' : 'text-slate-400'}`}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter scope (e.g. PESO, MEP, labour)..."
              aria-label="Filter company capabilities"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-stone-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/20"
            />
          </div>
        </div>

        {/* 11 Objects Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-stone-200">
            <p className="text-slate-600 font-medium">No capabilities match "{searchQuery}".</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-3 text-sm font-mono text-amber-700 underline cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => {
              const Icon = getObjectIcon(item.id);
              return (
                <article
                  key={item.id}
                  className="group relative flex flex-col justify-between rounded-2xl bg-white border border-stone-200/90 p-6 shadow-sm hover:shadow-xl hover:border-amber-500/60 transition-all duration-300"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-slate-950 text-amber-400 flex items-center justify-center shrink-0 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-amber-700">
                            {item.code} · {item.category}
                          </span>
                        </div>
                      </div>
                      {item.highlightMetric && (
                        <span className="font-mono text-[10px] font-semibold uppercase px-2 py-1 rounded bg-amber-500/15 text-amber-900 border border-amber-500/25 shrink-0">
                          {item.highlightMetric}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-lg font-bold text-slate-950 leading-snug mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">{item.summary}</p>
                  </div>

                  <div className="pt-4 border-t border-stone-100 space-y-2">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Core Deliverables
                    </div>
                    <div className="grid grid-cols-1 gap-1.5">
                      {item.deliverables.map((del) => (
                        <div key={del} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                          <Check className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                          <span>{del}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
