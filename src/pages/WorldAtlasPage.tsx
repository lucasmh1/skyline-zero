import React, {useState} from 'react';
import {
  Award,
  Compass,
  Eye,
  EyeOff,
  MapPin,
  Medal,
  Radio,
  Shield,
  Sparkles,
} from 'lucide-react';
import {
  COMMEMORATIVE_PLAQUES,
  DISCOVERIES,
  FM_STATIONS,
  LANDING_PADS,
  PILOT_MEDALS,
  TAC_SCANNER_CHANNELS,
} from '../data/skylineData';

type SelectedMapNode =
  | {kind: 'pad'; name: string; district: string; coords: string; detail: string}
  | {
      kind: 'discovery';
      name: string;
      district: string;
      coords: string;
      detail: string;
      reward: string;
      category: string;
    };

// Map world coordinates [-2200..2200] cleanly onto SVG [30..470]
function toMapCoord(v: number): number {
  const clamped = Math.max(-2200, Math.min(2200, v));
  return 250 + (clamped / 2200) * 215;
}

export const WorldAtlasPage: React.FC = () => {
  const [revealAllSpoilers, setRevealAllSpoilers] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [selectedNode, setSelectedNode] = useState<SelectedMapNode>({
    kind: 'pad',
    name: LANDING_PADS[0].name,
    district: LANDING_PADS[0].district,
    coords: `[${LANDING_PADS[0].x}, ${LANDING_PADS[0].y}, ${LANDING_PADS[0].z}]`,
    detail: 'Primary VTOL Hangar launch & fast-travel pad in the Waterfront Quarter.',
  });

  const isRevealed = (id: string) => revealAllSpoilers || Boolean(revealedIds[id]);
  const toggleReveal = (id: string) =>
    setRevealedIds((prev) => ({...prev, [id]: !prev[id]}));

  return (
    <div className="space-y-14">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-display font-bold tracking-[0.22em] text-cyan-300 uppercase">
            4.8 KM × 4.8 KM COASTAL METROPOLIS &amp; FRONTIER
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white">
            Aurelia World Atlas &amp; Secrets
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl">
            Interactive radar map of all 17 VTOL Landing Pads, spoiler-protected Pilot&apos;s Passport Discoveries, 20 Hall of Honor Awards, and the 19-station offline FM &amp; VHF radio network.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setRevealAllSpoilers((v) => !v)}
          className={`min-h-[42px] px-4 py-2 rounded-xl font-display font-bold text-xs tracking-wider inline-flex items-center gap-2 cursor-pointer transition-all ${
            revealAllSpoilers
              ? 'aero-btn-amber text-slate-950'
              : 'aero-panel text-amber-200 border-amber-400/45 hover:border-amber-300'
          }`}
        >
          {revealAllSpoilers ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          <span>{revealAllSpoilers ? 'Hide All Secret Spoilers' : 'Reveal All Secret Locations'}</span>
        </button>
      </div>

      {/* INTERACTIVE 2D AURELIA RADAR MAP */}
      <section className="aero-panel-strong rounded-3xl p-5 sm:p-7 grid lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7">
          <div className="relative rounded-2xl bg-[#040914] border border-sky-400/25 overflow-hidden aspect-square max-h-[520px] mx-auto">
            <svg viewBox="0 0 500 500" className="w-full h-full">
              <defs>
                <radialGradient id="oceanGlow" cx="55%" cy="50%" r="65%">
                  <stop offset="0%" stopColor="#0C2442" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#040914" stopOpacity="1" />
                </radialGradient>
              </defs>
              <rect width="500" height="500" fill="url(#oceanGlow)" />

              {/* Subtle 1 km grid & radar range rings */}
              {[100, 175, 250, 325, 400].map((p) => (
                <g key={p} stroke="rgba(148,163,184,0.1)" strokeWidth="1">
                  <line x1={p} y1="20" x2={p} y2="480" />
                  <line x1="20" y1={p} x2="480" y2={p} />
                </g>
              ))}
              <circle cx="250" cy="250" r="80" fill="none" stroke="rgba(56,189,248,0.14)" strokeDasharray="4 4" />
              <circle cx="250" cy="250" r="160" fill="none" stroke="rgba(56,189,248,0.12)" strokeDasharray="4 4" />
              <circle cx="250" cy="250" r="225" fill="none" stroke="rgba(56,189,248,0.1)" />

              {/* Stylized landmass silhouettes */}
              <path
                d="M 40 160 Q 120 90 215 110 Q 270 155 280 250 Q 275 340 215 390 L 40 430 Z"
                fill="rgba(30, 41, 59, 0.55)"
                stroke="rgba(56, 189, 248, 0.25)"
                strokeWidth="1.5"
              />
              {/* Emerald Key / Eastshore / Safari Cay / Caldera islands */}
              <ellipse cx="320" cy="245" rx="22" ry="16" fill="rgba(16,185,129,0.22)" stroke="rgba(52,211,153,0.4)" />
              <ellipse cx="422" cy="248" rx="18" ry="13" fill="rgba(16,185,129,0.22)" stroke="rgba(52,211,153,0.4)" />
              <circle cx="354" cy="392" r="16" fill="rgba(249,115,22,0.22)" stroke="rgba(251,146,60,0.5)" />

              {/* Compass Labels */}
              <text x="250" y="16" textAnchor="middle" fill="#38BDF8" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">N (0°)</text>
              <text x="250" y="494" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono">S (180°)</text>
              <text x="12" y="254" textAnchor="start" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono">W</text>
              <text x="488" y="254" textAnchor="end" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono">E</text>

              {/* 17 VTOL Landing Pads (Cyan Diamonds) */}
              {LANDING_PADS.map((pad) => {
                const cx = toMapCoord(pad.x);
                const cy = toMapCoord(pad.z);
                const isSel = selectedNode.name === pad.name;
                return (
                  <g
                    key={pad.name}
                    className="cursor-pointer"
                    onClick={() =>
                      setSelectedNode({
                        kind: 'pad',
                        name: pad.name,
                        district: pad.district,
                        coords: `[${pad.x}, ${pad.y}, ${pad.z}]`,
                        detail: `Illuminated VTOL Landing Pad #${pad.index} — available for Fast Travel & BUTTER precision touchdowns.`,
                      })
                    }
                  >
                    {isSel && (
                      <circle cx={cx} cy={cy} r="11" fill="rgba(56,189,248,0.22)" stroke="#38BDF8" strokeWidth="1.5" />
                    )}
                    <rect
                      x={cx - 4.5}
                      y={cy - 4.5}
                      width="9"
                      height="9"
                      transform={`rotate(45 ${cx} ${cy})`}
                      fill={isSel ? '#F8FAFC' : '#38BDF8'}
                      stroke="#070B14"
                      strokeWidth="1.5"
                    />
                  </g>
                );
              })}

              {/* 14 Discoveries (Amber Beacons — only plotted when spoilers revealed!) */}
              {DISCOVERIES.filter((d) => typeof d.x === 'number' && typeof d.z === 'number').map((d) => {
                if (!isRevealed(d.id)) return null;
                const cx = toMapCoord(d.x!);
                const cy = toMapCoord(d.z!);
                const isSel = selectedNode.name === d.title;
                return (
                  <g
                    key={d.id}
                    className="cursor-pointer"
                    onClick={() =>
                      setSelectedNode({
                        kind: 'discovery',
                        name: d.title,
                        district: d.district,
                        coords: d.coordsLabel,
                        detail: d.hint,
                        reward: `+${d.credits.toLocaleString()} CR · +${d.xp} XP`,
                        category: d.category,
                      })
                    }
                  >
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSel ? 9 : 6}
                      fill={d.category === 'Easter Egg' ? '#F59E0B' : '#34D399'}
                      fillOpacity="0.28"
                    />
                    <circle
                      cx={cx}
                      cy={cy}
                      r="3.8"
                      fill={d.category === 'Easter Egg' ? '#FCD34D' : '#34D399'}
                      stroke="#070B14"
                      strokeWidth="1.2"
                    />
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Selected Node Telemetry Readout */}
        <div className="lg:col-span-5 space-y-5">
          <div className="space-y-1">
            <div className="text-[11px] font-display font-bold tracking-[0.2em] text-sky-400 uppercase flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              <span>TACTICAL RADAR INSPECTOR</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-white">
              Click Any Beacon to Inspect
            </h2>
          </div>

          <div className="aero-card-active rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-sky-500/20 border border-sky-400/45 text-[10px] font-display font-bold tracking-wider uppercase text-sky-200">
                {selectedNode.kind === 'pad' ? 'VTOL LANDING PAD' : selectedNode.category}
              </span>
              <span className="font-mono-num text-xs font-bold text-amber-300">
                {selectedNode.coords}
              </span>
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-white">{selectedNode.name}</h3>
              <div className="text-xs text-sky-300 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>{selectedNode.district}</span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {selectedNode.detail}
            </p>
            {selectedNode.kind === 'discovery' && (
              <div className="font-mono-num text-xs font-bold text-emerald-300 pt-1">
                Reward: {selectedNode.reward}
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-3 text-xs text-slate-300">
            <span className="inline-flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-sky-400 rotate-45 inline-block" />
              17 Landing Pads
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-300 inline-block" />
              Easter Eggs (Spoiler-Gated)
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
              Landmarks &amp; Stunt Spots
            </span>
          </div>
        </div>
      </section>

      {/* 14 PILOT'S PASSPORT DISCOVERIES (SPOILER-PROTECTED) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-display font-bold tracking-[0.2em] text-amber-300 uppercase flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SPOILER-PROTECTED EXPLORATION GUIDE</span>
            </p>
            <h2 className="font-display text-2xl font-bold text-white mt-0.5">
              All 14 Pilot&apos;s Passport Discoveries &amp; Easter Eggs
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-3.5">
          {DISCOVERIES.map((d) => {
            const shown = isRevealed(d.id);
            return (
              <div key={d.id} className="aero-card rounded-2xl p-4 flex flex-col justify-between gap-3">
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
                        <span
                          className={
                            d.category === 'Easter Egg'
                              ? 'text-amber-300'
                              : d.category === 'Stunt Spot'
                                ? 'text-sky-300'
                                : 'text-emerald-300'
                          }
                        >
                          {d.category}
                        </span>
                        <span className="text-white/25">·</span>
                        <span className="text-slate-400">{d.district}</span>
                      </div>
                      <h3 className="font-display text-base font-bold text-white mt-0.5">
                        {d.title}
                      </h3>
                    </div>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-400/35 font-mono-num text-[11px] font-bold text-emerald-300 shrink-0">
                      +{d.credits.toLocaleString()} CR
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    <strong className="text-slate-100">Hint:</strong> {d.hint}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-white/8">
                  {shown ? (
                    <span className="font-mono-num text-xs font-bold text-amber-300">
                      Coords: {d.coordsLabel}
                    </span>
                  ) : (
                    <span className="font-mono-num text-xs text-slate-500">
                      Coords: [HIDDEN SPOILER]
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleReveal(d.id)}
                    className="min-h-[30px] px-2.5 rounded-lg aero-btn-glass text-[11px] font-semibold text-sky-300 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {shown ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{shown ? 'Hide' : 'Reveal Coords'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 17 LANDING PADS DIRECTORY */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-white">
          All 17 VTOL Landing Pads
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {LANDING_PADS.map((p) => (
            <div
              key={p.index}
              className="aero-card rounded-xl px-4 py-3 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="font-display text-sm font-bold text-white truncate">
                  {String(p.index).padStart(2, '0')}. {p.name}
                </div>
                <div className="text-[11px] text-slate-400 truncate">{p.district}</div>
              </div>
              <span className="font-mono-num text-[11px] text-sky-300 shrink-0">
                [{p.x}, {Math.round(p.y)}, {p.z}]
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* IN-FLIGHT RADIO NETWORK (19 FM + 3 VHF) */}
      <section className="aero-panel rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="space-y-1">
          <p className="text-xs font-display font-bold tracking-[0.2em] text-sky-400 uppercase flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5" />
            <span>100% OFFLINE AUDIO SOUNDTRACK</span>
          </p>
          <h2 className="font-display text-2xl font-bold text-white">
            19 Aurelia FM Stations + 3 VHF Tactical Scanners
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {FM_STATIONS.map((st) => (
            <div
              key={st.freq}
              className="aero-card rounded-xl p-3 flex items-center gap-3"
            >
              <span
                className="font-mono-num text-xs font-extrabold px-2 py-1 rounded-lg bg-black/40 border border-white/10 shrink-0"
                style={{color: st.accent}}
              >
                {st.freq}
              </span>
              <div className="min-w-0">
                <div className="font-display text-xs font-bold text-white truncate">{st.name}</div>
                <div className="text-[10px] text-slate-400 truncate">{st.genre}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="aero-card-emerald rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-2 font-display text-xs font-bold tracking-widest text-emerald-300 uppercase">
            <Shield className="w-4 h-4" />
            <span>SPECTRE-X9 Phantom Encrypted VHF TAC-SCANNER (3 Channels)</span>
          </div>
          <div className="grid sm:grid-cols-3 gap-2.5">
            {TAC_SCANNER_CHANNELS.map((ch) => (
              <div
                key={ch.freq}
                className="rounded-xl bg-[#06130E]/80 border border-emerald-400/25 p-3"
              >
                <div className="font-mono-num text-xs font-bold text-emerald-300">{ch.freq}</div>
                <div className="font-display text-sm font-bold text-white mt-0.5">{ch.name}</div>
                <div className="text-[11px] text-slate-300">{ch.agency}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 20 AWARDS: 6 PLAQUES & 14 MEDALS */}
      <section className="grid lg:grid-cols-2 gap-6">
        <div className="aero-panel rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-300" />
            <span>6 Engraved Commemorative Plaques</span>
          </h2>
          <div className="space-y-2">
            {COMMEMORATIVE_PLAQUES.map((p) => (
              <div
                key={p.title}
                className="aero-card-amber rounded-xl px-4 py-3 flex items-center justify-between gap-3"
              >
                <span className="font-display text-sm font-bold text-white">{p.title}</span>
                <span className="text-xs text-amber-200/90 text-right">{p.req}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="aero-panel rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
            <Medal className="w-5 h-5 text-sky-400" />
            <span>14 Pilot Medals &amp; Ribbons</span>
          </h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {PILOT_MEDALS.map((m) => (
              <div key={m.title} className="aero-card rounded-xl px-3 py-2.5">
                <div className="font-display text-xs font-bold text-white">{m.title}</div>
                <div className="text-[11px] text-slate-400 mt-0.5">{m.req}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
