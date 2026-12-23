import React, { useState } from 'react';
import { Flame, CheckCircle2, FileCheck2, Fuel, Zap, ShieldCheck } from 'lucide-react';
import { FUEL_EPC_HOTSPOTS, FuelHotspot } from '../data/companyData';

const EPC_STAGES = [
  {
    step: '01',
    title: 'Engineering & Statutory Clearances',
    desc: 'Site feasibility, CAD structural drawings, and complete PESO, Fire Department & local authority NOC processing.',
  },
  {
    step: '02',
    title: 'Civil Foundations, Tanks & Perimeters',
    desc: 'RCC underground/above-ground tank pits, pipelines, compound walls, retaining walls, and gate pillars.',
  },
  {
    step: '03',
    title: 'Canopy Fabrication & Multi-Fuel Systems',
    desc: 'Structural steel canopies, petrol/diesel/CNG/LPG dispensers, EV charging bays, and integrated MEP.',
  },
  {
    step: '04',
    title: 'Forecourt Paving & Commissioning',
    desc: 'Heavy-duty concrete pavement, drainage, landscaping, calibration, safety audits, and turnkey OMC handover.',
  },
];

export const FuelEpcInteractive: React.FC = () => {
  const [activeHotspot, setActiveHotspot] = useState<FuelHotspot>(FUEL_EPC_HOTSPOTS[0]);

  return (
    <section id="fuel-epc" className="relative py-24 bg-[#0E1420] border-y border-white/10 overflow-hidden">
      <div className="absolute inset-0 bg-blueprint-grid opacity-40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-xs uppercase tracking-widest">
              <Fuel className="w-3.5 h-3.5" />
              Specialized Turnkey EPC Vertical
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Petrol, Diesel, CNG, LPG &amp; EV Retail Outlets —{' '}
              <span className="text-amber-400">Concept to PESO Commissioning</span>
            </h2>
          </div>
          <p className="text-slate-300 max-w-md text-sm sm:text-base leading-relaxed">
            Built for Oil Marketing Companies (OMCs) and private energy franchisees. Click any engineering node on
            our interactive station blueprint below to inspect our turnkey scope.
          </p>
        </div>

        {/* Interactive Blueprint + Detail Inspector */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive Architectural Blueprint Canvas */}
          <div className="lg:col-span-7 rounded-2xl bg-[#090D15] border border-white/12 p-4 sm:p-6 flex flex-col justify-between shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="font-mono text-xs text-slate-300 uppercase tracking-wider">
                  Interactive EPC Station Schematic · Objects 02, 03, 04 &amp; 06
                </span>
              </div>
              <span className="font-mono text-[11px] text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20">
                Click Nodes
              </span>
            </div>

            {/* SVG Architectural Isometric-Style Cross-Section */}
            <div className="relative w-full aspect-[16/10] rounded-xl bg-[#0B111C] border border-slate-800/80 overflow-hidden">
              <svg
                viewBox="0 0 800 500"
                className="w-full h-full"
                role="img"
                aria-label="Turnkey Fuel and EV Station Engineering Blueprint"
              >
                <defs>
                  <pattern id="smallGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(148,163,184,0.07)" strokeWidth="1" />
                  </pattern>
                  <linearGradient id="canopyGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#1E293B" />
                    <stop offset="50%" stopColor="#334155" />
                    <stop offset="100%" stopColor="#1E293B" />
                  </linearGradient>
                  <linearGradient id="tankGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#D97706" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#92400E" stopOpacity="0.25" />
                  </linearGradient>
                </defs>

                <rect width="800" height="500" fill="url(#smallGrid)" />

                {/* Ground Horizon & Forecourt Slab */}
                <line x1="30" y1="320" x2="770" y2="320" stroke="#475569" strokeWidth="2" />
                <rect x="60" y="320" width="680" height="18" fill="#1E293B" stroke="#475569" strokeWidth="1" />
                {/* Paving Hatch */}
                <path
                  d="M90 320 L80 338 M150 320 L140 338 M210 320 L200 338 M270 320 L260 338 M330 320 L320 338 M390 320 L380 338 M450 320 L440 338 M510 320 L500 338 M570 320 L560 338 M630 320 L620 338 M690 320 L680 338"
                  stroke="#334155"
                  strokeWidth="1"
                />

                {/* Underground Tank Pit (Left Subsurface) */}
                <rect
                  x="75"
                  y="346"
                  width="220"
                  height="112"
                  rx="6"
                  fill="#0F172A"
                  stroke="#64748B"
                  strokeDasharray="6 4"
                  strokeWidth="1.5"
                />
                {/* Two Underground Cylindrical Fuel Tanks */}
                <rect x="95" y="368" width="84" height="58" rx="28" fill="url(#tankGrad)" stroke="#F59E0B" strokeWidth="1.8" />
                <rect x="193" y="368" width="84" height="58" rx="28" fill="url(#tankGrad)" stroke="#F59E0B" strokeWidth="1.8" />
                <text x="137" y="401" textAnchor="middle" fill="#FDE68A" fontSize="11" fontFamily="monospace">
                  TANK-01
                </text>
                <text x="235" y="401" textAnchor="middle" fill="#FDE68A" fontSize="11" fontFamily="monospace">
                  TANK-02
                </text>

                {/* Underground Piping to Dispensers */}
                <path
                  d="M137 368 V342 H375 V320 M235 368 V352 H455 V320"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="2"
                  strokeDasharray="5 3"
                />

                {/* Canopy Steel Columns */}
                <rect x="296" y="155" width="16" height="165" fill="#475569" stroke="#94A3B8" strokeWidth="1" />
                <rect x="492" y="155" width="16" height="165" fill="#475569" stroke="#94A3B8" strokeWidth="1" />

                {/* Cantilevered Canopy Roof Truss */}
                <polygon
                  points="200,122 600,122 580,158 220,158"
                  fill="url(#canopyGrad)"
                  stroke="#94A3B8"
                  strokeWidth="1.8"
                />
                {/* Amber Fascia Strip */}
                <rect x="210" y="138" width="380" height="7" fill="#F59E0B" />
                <text x="400" y="110" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">
                  STRUCTURAL STEEL CANOPY · WIND-RATED TRUSS
                </text>

                {/* Dispenser Islands & EV Bay */}
                <rect x="348" y="258" width="44" height="62" rx="4" fill="#1E293B" stroke="#E2E8F0" strokeWidth="1.5" />
                <rect x="357" y="268" width="26" height="18" rx="2" fill="#0EA5E9" fillOpacity="0.35" stroke="#38BDF8" />
                <rect x="428" y="258" width="44" height="62" rx="4" fill="#1E293B" stroke="#E2E8F0" strokeWidth="1.5" />
                <rect x="437" y="268" width="26" height="18" rx="2" fill="#F59E0B" fillOpacity="0.3" stroke="#FBBF24" />
                {/* EV Fast Charger Unit */}
                <rect x="530" y="250" width="36" height="70" rx="5" fill="#0F172A" stroke="#10B981" strokeWidth="1.6" />
                <text x="548" y="287" textAnchor="middle" fill="#34D399" fontSize="10" fontFamily="monospace">
                  EV
                </text>

                {/* Sales / Office Building & PESO Control Room (Right) */}
                <rect x="605" y="210" width="125" height="110" fill="#162032" stroke="#64748B" strokeWidth="1.6" />
                <rect x="622" y="230" width="45" height="38" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.2" />
                <rect x="680" y="255" width="32" height="65" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.2" />
                <text x="667" y="198" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">
                  SALES + PESO / FIRE PANEL
                </text>

                {/* Compound / Retaining Wall (Far Right & Far Left) */}
                <rect x="48" y="255" width="16" height="65" fill="#334155" stroke="#64748B" />
                <rect x="736" y="245" width="18" height="75" fill="#334155" stroke="#64748B" />
                <text x="580" y="376" fill="#94A3B8" fontSize="10" fontFamily="monospace">
                  HEAVY-AXLE FORECOURT + OIL-WATER SEPARATOR DRAINAGE
                </text>
              </svg>

              {/* Interactive Hotspot Pins */}
              {FUEL_EPC_HOTSPOTS.map((spot) => {
                const isActive = spot.id === activeHotspot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspot(spot)}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-none`}
                    aria-label={`Inspect ${spot.title}`}
                  >
                    <span
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[11px] font-semibold transition-all shadow-lg ${
                        isActive
                          ? 'bg-amber-500 text-slate-950 scale-110 ring-4 ring-amber-500/30'
                          : 'bg-[#0F172A]/90 text-amber-300 border border-amber-400/50 hover:bg-amber-500 hover:text-slate-950'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-slate-950' : 'bg-amber-400'}`} />
                      {spot.code}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Hotspot Quick Selector Strip */}
            <div className="flex flex-wrap gap-2 mt-4">
              {FUEL_EPC_HOTSPOTS.map((spot) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveHotspot(spot)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                    spot.id === activeHotspot.id
                      ? 'bg-amber-500 text-slate-950 font-semibold'
                      : 'bg-white/[0.04] text-slate-300 border border-white/10 hover:border-amber-500/40'
                  }`}
                >
                  {spot.code} · {spot.title.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Selected Hotspot Inspector + Real Photo */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-2xl overflow-hidden border border-white/12 bg-[#111827] shadow-xl">
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <img
                  src="./images/fuel-epc-station.jpg"
                  alt="Modern turnkey petrol, CNG, and EV charging retail station engineered by BNS Constructions"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-[#111827]/20 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                  <span className="font-mono text-xs bg-slate-950/80 backdrop-blur px-2.5 py-1 rounded border border-white/15 text-amber-300">
                    {activeHotspot.objectRef}
                  </span>
                  <span className="font-mono text-xs bg-emerald-500/20 backdrop-blur px-2.5 py-1 rounded border border-emerald-400/30 text-emerald-300">
                    OMC Turnkey Standard
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-xs text-amber-400 uppercase tracking-widest">
                      {activeHotspot.code} Specification
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
                      {activeHotspot.title}
                    </h3>
                    <p className="text-sm text-slate-400 mt-1">{activeHotspot.subtitle}</p>
                  </div>
                </div>

                <ul className="space-y-2.5 pt-2 border-t border-white/10">
                  {activeHotspot.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Statutory Compliance Highlight */}
            <div className="rounded-2xl bg-gradient-to-br from-amber-500/12 via-[#111827] to-[#111827] border border-amber-500/25 p-5 flex items-start gap-4">
              <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 shrink-0">
                <FileCheck2 className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <h4 className="font-display font-semibold text-white text-base">
                  Single-Window PESO, Fire &amp; Statutory Liaison
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  We manage technical submissions, safety distance layouts, Fire Department NOCs, and PESO
                  approvals on behalf of clients—eliminating commissioning bottlenecks.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Stage EPC Execution Strip */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
          {EPC_STAGES.map((stage, idx) => {
            const icons = [ShieldCheck, Flame, Zap, CheckCircle2];
            const Icon = icons[idx];
            return (
              <div
                key={stage.step}
                className="rounded-xl bg-[#111827]/70 border border-white/10 p-5 hover:border-amber-500/40 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold text-amber-400">STAGE {stage.step}</span>
                  <Icon className="w-4 h-4 text-slate-400" />
                </div>
                <h4 className="font-display font-semibold text-white text-base mb-1.5">{stage.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{stage.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
