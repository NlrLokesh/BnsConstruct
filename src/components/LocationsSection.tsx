import React, { useState } from 'react';
import { MapPin, Compass, CheckCircle2, Globe } from 'lucide-react';
import { REGIONAL_HUBS, RegionalHub } from '../data/companyData';

export const LocationsSection: React.FC = () => {
  const [selectedHub, setSelectedHub] = useState<RegionalHub>(REGIONAL_HUBS[0]);

  return (
    <section id="locations" className="relative py-24 bg-[#F1EFEA] text-slate-900 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left: Regional Corridor Map Schematic */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950 text-amber-400 font-mono text-xs uppercase tracking-widest">
                <Globe className="w-3.5 h-3.5" />
                Strategic Operations Network
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight">
                Anchored in Hyderabad &amp; Bangalore. Executing Across India.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Our dual-hub engineering presence enables rapid mobilization of structural steel crews, building
                materials, machinery, and OMC turnkey teams across South India and nationwide corridors.
              </p>
            </div>

            {/* Interactive SVG Network Map */}
            <div className="rounded-2xl bg-[#0B0F17] border border-slate-800 p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-amber-400 uppercase tracking-wider">
                  Pan-India Logistics &amp; EPC Corridor
                </span>
                <span className="font-mono text-[11px] text-slate-400">Select Hub</span>
              </div>

              <svg viewBox="0 0 520 300" className="w-full h-auto" role="img" aria-label="Hyderabad and Bangalore Operational Corridor Map">
                <defs>
                  <pattern id="mapGrid" width="26" height="26" patternUnits="userSpaceOnUse">
                    <path d="M 26 0 L 0 0 0 26" fill="none" stroke="rgba(148,163,184,0.08)" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="520" height="300" rx="10" fill="#0F172A" />
                <rect width="520" height="300" rx="10" fill="url(#mapGrid)" />

                {/* Stylized Peninsular & Pan-India Corridor Arcs */}
                <path
                  d="M 180 32 L 320 45 L 385 110 L 340 190 L 260 272 L 195 245 L 145 140 Z"
                  fill="#1E293B"
                  fillOpacity="0.45"
                  stroke="#334155"
                  strokeWidth="1.5"
                />

                {/* Pan-India Highway / Logistics Lines */}
                <path d="M 255 135 Q 230 85 250 45" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 4" />
                <path d="M 255 135 Q 320 115 360 118" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 4" />
                <path d="M 255 135 Q 195 135 160 142" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 4" />
                {/* Primary HYD <-> BLR Corridor */}
                <path d="M 255 135 L 245 212" fill="none" stroke="#F59E0B" strokeWidth="2.5" />

                {/* Pan-India Reach Labels */}
                <text x="252" y="38" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="monospace">
                  NORTH &amp; CENTRAL INDIA
                </text>
                <text x="115" y="146" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="monospace">
                  WEST CORRIDOR
                </text>
                <text x="415" y="122" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="monospace">
                  EAST &amp; COASTAL
                </text>

                {/* Hyderabad Hub Node */}
                <g
                  className="cursor-pointer"
                  onClick={() => setSelectedHub(REGIONAL_HUBS[0])}
                >
                  <circle
                    cx="255"
                    cy="135"
                    r={selectedHub.id === 'hyderabad' ? 18 : 13}
                    fill="#F59E0B"
                    fillOpacity="0.2"
                  />
                  <circle
                    cx="255"
                    cy="135"
                    r="7"
                    fill={selectedHub.id === 'hyderabad' ? '#F59E0B' : '#94A3B8'}
                    stroke="#0B0F17"
                    strokeWidth="2"
                  />
                  <text
                    x="272"
                    y="138"
                    fill={selectedHub.id === 'hyderabad' ? '#FBBF24' : '#E2E8F0'}
                    fontSize="12"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    HYDERABAD
                  </text>
                </g>

                {/* Bangalore Hub Node */}
                <g
                  className="cursor-pointer"
                  onClick={() => setSelectedHub(REGIONAL_HUBS[1])}
                >
                  <circle
                    cx="245"
                    cy="212"
                    r={selectedHub.id === 'bangalore' ? 18 : 13}
                    fill="#F59E0B"
                    fillOpacity="0.2"
                  />
                  <circle
                    cx="245"
                    cy="212"
                    r="7"
                    fill={selectedHub.id === 'bangalore' ? '#F59E0B' : '#94A3B8'}
                    stroke="#0B0F17"
                    strokeWidth="2"
                  />
                  <text
                    x="262"
                    y="216"
                    fill={selectedHub.id === 'bangalore' ? '#FBBF24' : '#E2E8F0'}
                    fontSize="12"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    BANGALORE
                  </text>
                </g>
              </svg>
            </div>
          </div>

          {/* Right: Hub Switcher & Detail Card */}
          <div className="lg:col-span-6 space-y-5">
            <div className="grid grid-cols-2 gap-3">
              {REGIONAL_HUBS.map((hub) => {
                const active = hub.id === selectedHub.id;
                return (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => setSelectedHub(hub)}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-slate-950 text-white border-slate-950 shadow-xl'
                        : 'bg-white text-slate-900 border-stone-300 hover:border-amber-500'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span
                        className={`font-mono text-[11px] uppercase ${
                          active ? 'text-amber-400' : 'text-slate-500'
                        }`}
                      >
                        {hub.state}
                      </span>
                      <MapPin className={`w-4 h-4 ${active ? 'text-amber-400' : 'text-slate-400'}`} />
                    </div>
                    <div className="font-display text-xl font-bold">{hub.city}</div>
                    <div className={`font-mono text-[11px] mt-1 ${active ? 'text-slate-400' : 'text-slate-500'}`}>
                      {hub.coordinates}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Hub Details */}
            <div className="rounded-2xl bg-white border border-stone-200 p-6 sm:p-8 shadow-sm space-y-6">
              <div className="border-b border-stone-100 pb-4">
                <div className="flex items-center gap-2 font-mono text-xs text-amber-700 uppercase tracking-wider">
                  <Compass className="w-4 h-4" />
                  {selectedHub.role}
                </div>
                <h3 className="font-display text-2xl font-bold text-slate-950 mt-1">
                  {selectedHub.city} Operations Center
                </h3>
                <p className="text-sm text-slate-600 mt-1">{selectedHub.activeSitesNote}</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2.5">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-500">
                    Execution Focus
                  </h4>
                  <ul className="space-y-2">
                    {selectedHub.focusAreas.map((area) => (
                      <li key={area} className="flex items-start gap-2 text-sm text-slate-800">
                        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-500">
                    Primary Corridors
                  </h4>
                  <ul className="space-y-2">
                    {selectedHub.corridors.map((corridor) => (
                      <li key={corridor} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-2 shrink-0" />
                        <span>{corridor}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
