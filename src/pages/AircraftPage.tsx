import React, {useMemo, useState} from 'react';
import {motion} from 'motion/react';
import {
  Flame,
  Palette,
  Radio,
  RotateCcw,
  Shield,
  Sparkles,
  Wrench,
  Zap,
} from 'lucide-react';
import {
  AIRCRAFT_LIST,
  computeUpgradeTierCost,
  GARAGE_FINISHES,
  GARAGE_FX,
  GARAGE_INTERIORS,
  GARAGE_PAINTS,
  GARAGE_SKINS,
  UPGRADE_TRACKS,
} from '../data/skylineData';

const STAT_META = [
  {key: 'power' as const, label: 'Engine Power', max: 100, unit: 'kW'},
  {key: 'speed' as const, label: 'Max Speed', max: 135, unit: 'idx'},
  {key: 'vtol' as const, label: 'VTOL Lift', max: 100, unit: 'kN'},
  {key: 'handling' as const, label: 'Handling', max: 100, unit: 'deg/s'},
  {key: 'boostSec' as const, label: 'Boost Duration', max: 10, unit: 's'},
  {key: 'energy' as const, label: 'Energy Cell', max: 100, unit: 'kWh'},
  {key: 'armor' as const, label: 'Composite Armor', max: 180, unit: 'HP'},
  {key: 'efficiency' as const, label: 'Efficiency', max: 100, unit: '%'},
];

export const AircraftPage: React.FC = () => {
  const [selectedId, setSelectedId] = useState(AIRCRAFT_LIST[0].id);
  const [previewPaintHex, setPreviewPaintHex] = useState<string | null>(null);
  const [previewFxHex, setPreviewFxHex] = useState<string | null>(null);
  const [tiers, setTiers] = useState<Record<string, number>>(() =>
    Object.fromEntries(UPGRADE_TRACKS.map((t) => [t.id, 0])),
  );

  const craft = AIRCRAFT_LIST.find((a) => a.id === selectedId) ?? AIRCRAFT_LIST[0];
  const activePaintHex = previewPaintHex ?? craft.defaultPaintHex;
  const activeFxHex = previewFxHex ?? craft.defaultFxHex;

  const totalUpgradeCost = useMemo(() => {
    let sum = 0;
    for (const track of UPGRADE_TRACKS) {
      const targetLvl = tiers[track.id] ?? 0;
      for (let l = 0; l < targetLvl; l++) {
        sum += computeUpgradeTierCost(track, l);
      }
    }
    return sum;
  }, [tiers]);

  const handleSelectCraft = (id: string) => {
    setSelectedId(id);
    setPreviewPaintHex(null);
    setPreviewFxHex(null);
  };

  const setAllTiers = (lvl: number) => {
    setTiers(Object.fromEntries(UPGRADE_TRACKS.map((t) => [t.id, lvl])));
  };

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="space-y-2">
        <p className="text-xs font-display font-bold tracking-[0.22em] text-sky-400 uppercase">
          FLEET DATABASE &amp; TUNING LAB
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-white">
          Aircraft Hangar
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl">
          Inspect all 7 electric VTOL &amp; 6-DOF aerobatic aircraft, compare base performance telemetry, preview garage finishes, and calculate exact 5-tier upgrade costs.
        </p>
      </div>

      {/* 7-Aircraft Selector Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2.5">
        {AIRCRAFT_LIST.map((item) => {
          const active = item.id === craft.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectCraft(item.id)}
              className={`rounded-2xl p-3 text-left flex flex-col justify-between gap-2 cursor-pointer transition-all ${
                active
                  ? item.isSecret
                    ? 'aero-card-emerald'
                    : 'aero-card-active'
                  : 'aero-card'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span
                  className="w-3.5 h-3.5 rounded-full aero-swatch-metallic border border-white/40 shrink-0"
                  style={{backgroundColor: item.defaultPaintHex}}
                />
                {item.isSecret ? (
                  <span className="text-[9px] font-mono-num font-bold text-emerald-300">
                    7-DAY
                  </span>
                ) : item.isAerobatic ? (
                  <span className="text-[9px] font-mono-num font-bold text-amber-300">
                    6-DOF
                  </span>
                ) : (
                  <span className="text-[9px] font-mono-num text-slate-400">
                    LV.{item.unlockLevel}
                  </span>
                )}
              </div>
              <div>
                <div className="font-display text-xs font-bold text-white leading-tight">
                  {item.name}
                </div>
                <div className="font-mono-num text-[10px] text-slate-400 mt-0.5">
                  {item.isSecret
                    ? 'Secret Unlock'
                    : item.price === 0
                      ? 'Starter · Free'
                      : `${item.price.toLocaleString()} CR`}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive Aircraft Detail Stage */}
      <motion.section
        key={craft.id}
        initial={{opacity: 0, y: 10}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.2}}
        className="aero-panel-strong rounded-3xl overflow-hidden grid lg:grid-cols-12"
      >
        {/* Visual Preview Column */}
        <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[360px] bg-[#060C18] flex flex-col justify-between p-6">
          <img
            src={craft.image}
            alt={craft.name}
            className="absolute inset-0 w-full h-full object-cover opacity-85"
          />
          <div
            className="absolute inset-0 opacity-25 mix-blend-color pointer-events-none transition-colors duration-300"
            style={{backgroundColor: activePaintHex}}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/35 to-[#070B14]/45" />

          <div className="relative z-10 flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-[#070B14]/80 border border-sky-400/35 font-mono-num text-[11px] font-bold text-sky-300">
              {craft.designation}
            </span>
            {craft.isAerobatic && (
              <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-400/50 text-[11px] font-display font-bold text-amber-200 inline-flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                6-DOF AEROBATICS
              </span>
            )}
            {craft.scannerOnly && (
              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/50 text-[11px] font-display font-bold text-emerald-200 inline-flex items-center gap-1">
                <Radio className="w-3 h-3" />
                VHF TAC-SCANNER
              </span>
            )}
          </div>

          <div className="relative z-10 space-y-2">
            <div className="text-xs font-semibold uppercase tracking-widest text-sky-300">
              {craft.role}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              {craft.name}
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-lg">
              {craft.special}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs">
              <span className="px-3 py-1 rounded-lg bg-white/8 border border-white/15 font-mono-num font-bold text-white">
                {craft.unlockLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <span
                  className="w-3.5 h-3.5 rounded-full aero-swatch-metallic border border-white/40"
                  style={{backgroundColor: activePaintHex}}
                />
                <span>{craft.defaultPaintName}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <span
                  className="w-3.5 h-3.5 rounded-full border border-white/50"
                  style={{
                    backgroundColor: activeFxHex,
                    boxShadow: `0 0 10px ${activeFxHex}`,
                  }}
                />
                <span>{craft.defaultFxName}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Base Telemetry Bars Column */}
        <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-sm font-bold tracking-[0.16em] text-sky-300 uppercase flex items-center gap-2">
                <Zap className="w-4 h-4" />
                <span>Base Airframe Telemetry</span>
              </h3>
              <span className="font-mono-num text-xs text-slate-400">Stock T0 Spec</span>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {STAT_META.map((s) => {
                const raw = craft.stats[s.key];
                const pct = Math.min(100, Math.round((raw / s.max) * 100));
                return (
                  <div key={s.key} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-300 font-medium">{s.label}</span>
                      <span className="font-mono-num font-bold text-white">
                        {raw}
                        <span className="text-slate-400 font-normal ml-0.5 text-[11px]">
                          {s.unit === 'idx' ? '' : s.unit}
                        </span>
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${pct}%`,
                          background: `linear-gradient(90deg, #0ea5e9, ${activeFxHex})`,
                          boxShadow: `0 0 10px ${activeFxHex}88`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {craft.isSecret && (
            <div className="aero-card-emerald rounded-xl p-3.5 text-xs text-emerald-100 flex items-start gap-2.5">
              <Shield className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
              <span>
                <strong>Classified Mil-Spec Restriction:</strong> SPECTRE-X9 Phantom uses authorized Tactical Dark Green &amp; Stealth Matte Black RAM coatings and replaces civilian FM radio with the 3-channel encrypted VHF TAC-SCANNER.
              </span>
            </div>
          )}
        </div>
      </motion.section>

      {/* INTERACTIVE UPGRADE SHOP COST CALCULATOR */}
      <section className="aero-panel rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="text-xs font-display font-bold tracking-[0.2em] text-sky-400 uppercase flex items-center gap-1.5">
              <Wrench className="w-3.5 h-3.5" />
              <span>8 UPGRADE TRACKS · 5 TIERS EACH</span>
            </p>
            <h2 className="font-display text-2xl font-bold text-white mt-1">
              Interactive Upgrade Cost Calculator
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="aero-card rounded-xl px-4 py-2 text-right">
              <div className="text-[10px] uppercase tracking-wider text-slate-400">
                Planned Build Cost
              </div>
              <div className="font-mono-num text-lg font-bold text-emerald-300">
                {totalUpgradeCost.toLocaleString()} CR
              </div>
            </div>
            <button
              type="button"
              onClick={() => setAllTiers(5)}
              className="min-h-[40px] px-3.5 rounded-xl aero-btn-amber text-slate-950 font-display font-bold text-xs tracking-wider cursor-pointer"
            >
              Max All (T5)
            </button>
            <button
              type="button"
              onClick={() => setAllTiers(0)}
              className="min-h-[40px] px-3 rounded-xl aero-btn-glass text-slate-200 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {UPGRADE_TRACKS.map((track) => {
            const lvl = tiers[track.id] ?? 0;
            const nextCost = lvl < 5 ? computeUpgradeTierCost(track, lvl) : 0;
            return (
              <div
                key={track.id}
                className={`rounded-2xl p-4 flex flex-col justify-between gap-3 ${
                  lvl >= 5 ? 'aero-card-amber' : 'aero-card'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-white">{track.label}</h3>
                    <span className="font-mono-num text-xs font-bold text-sky-300">
                      T{lvl}/5
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed mt-1">
                    {track.effect}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="grid grid-cols-6 gap-1">
                    {[0, 1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setTiers((prev) => ({...prev, [track.id]: n}))}
                        className={`h-7 rounded-md font-mono-num text-[11px] font-bold cursor-pointer transition-all ${
                          n === lvl
                            ? n === 5
                              ? 'aero-btn-amber text-slate-950'
                              : 'aero-btn-primary text-slate-950'
                            : n < lvl
                              ? 'bg-sky-500/25 border border-sky-400/45 text-sky-200'
                              : 'bg-white/6 border border-white/10 text-slate-400 hover:text-white'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-mono-num">
                    <span className="text-slate-400">
                      Base {track.baseCost} · {track.multiplier.toFixed(2)}×
                    </span>
                    <span className={lvl >= 5 ? 'text-amber-300 font-bold' : 'text-emerald-300'}>
                      {lvl >= 5 ? 'MAX SPEC' : `Next: ${nextCost.toLocaleString()} CR`}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* GARAGE CUSTOMIZATION CATALOG */}
      <section className="space-y-5">
        <div>
          <p className="text-xs font-display font-bold tracking-[0.2em] text-cyan-300 uppercase flex items-center gap-1.5">
            <Palette className="w-3.5 h-3.5" />
            <span>3D PAINT BAY CATALOG</span>
          </p>
          <h2 className="font-display text-2xl font-bold text-white mt-1">
            Paints, Finishes, Skins, Thruster FX &amp; Cabin Interiors
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Click any Paint or Thruster FX swatch below to preview its tint &amp; glow live on the aircraft stage above.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-5">
          {/* Paints */}
          <div className="aero-panel rounded-2xl p-5 space-y-3">
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Paints (10 Civilian + 2 Mil-Spec)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {GARAGE_PAINTS.map((p) => {
                const selected = activePaintHex.toLowerCase() === p.hex.toLowerCase();
                return (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => setPreviewPaintHex(p.hex)}
                    className={`p-2.5 rounded-xl flex items-center gap-2.5 text-left cursor-pointer ${
                      selected ? 'aero-card-active' : 'aero-card'
                    }`}
                  >
                    <span
                      className="w-6 h-6 rounded-full aero-swatch-metallic border border-white/40 shrink-0"
                      style={{backgroundColor: p.hex}}
                    />
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold text-white truncate">{p.name}</div>
                      <div className="font-mono-num text-[10px] text-slate-400">
                        {p.milSpec ? 'Mil-Spec' : p.cost === 0 ? 'Free' : `${p.cost} CR`}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Finishes, FX, Skins, Interiors */}
          <div className="space-y-4">
            <div className="aero-panel rounded-2xl p-5 space-y-3">
              <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-sky-400" />
                <span>Thruster Afterburner FX (5)</span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {GARAGE_FX.map((fx) => {
                  const selected = activeFxHex.toLowerCase() === fx.hex.toLowerCase();
                  return (
                    <button
                      key={fx.name}
                      type="button"
                      onClick={() => setPreviewFxHex(fx.hex)}
                      className={`p-2.5 rounded-xl flex items-center gap-2.5 text-left cursor-pointer ${
                        selected ? 'aero-card-active' : 'aero-card'
                      }`}
                    >
                      <span
                        className="w-5 h-5 rounded-full border border-white/60 shrink-0"
                        style={{
                          backgroundColor: fx.hex,
                          boxShadow: `0 0 12px ${fx.hex}`,
                        }}
                      />
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold text-white truncate">
                          {fx.name}
                        </div>
                        <div className="font-mono-num text-[10px] text-slate-400">
                          {fx.cost === 0 ? 'Free' : `${fx.cost} CR`}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="aero-panel rounded-2xl p-4 space-y-2.5">
                <h3 className="font-display text-xs font-bold tracking-wider text-sky-300 uppercase">
                  Surface Finishes (4)
                </h3>
                <div className="space-y-1.5">
                  {GARAGE_FINISHES.map((f) => (
                    <div
                      key={f.name}
                      className="flex items-center justify-between gap-2 text-xs px-2.5 py-1.5 rounded-lg bg-white/4 border border-white/8"
                    >
                      <span className="flex items-center gap-2 text-slate-200">
                        <span
                          className="w-3 h-5 rounded-full border border-white/30"
                          style={{background: f.preview}}
                        />
                        {f.name}
                      </span>
                      <span className="font-mono-num text-[11px] text-slate-400">
                        {f.cost === 0 ? 'Free' : `${f.cost} CR`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="aero-panel rounded-2xl p-4 space-y-2.5">
                <h3 className="font-display text-xs font-bold tracking-wider text-sky-300 uppercase">
                  Livery Skins (5) &amp; Interiors (4)
                </h3>
                <div className="space-y-1.5">
                  {GARAGE_SKINS.map((s) => (
                    <div
                      key={s.name}
                      className="flex items-center justify-between gap-2 text-xs px-2.5 py-1 rounded-lg bg-white/4 border border-white/8"
                    >
                      <span className="flex items-center gap-2 text-slate-200">
                        <span
                          className="w-2 h-4 rounded-full"
                          style={{backgroundColor: s.accent}}
                        />
                        {s.name}
                      </span>
                      <span className="font-mono-num text-[10px] text-slate-400">
                        {s.cost === 0 ? 'Free' : `${s.cost} CR`}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="pt-1 flex flex-wrap gap-1.5">
                  {GARAGE_INTERIORS.map((i) => (
                    <span
                      key={i.name}
                      className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] text-slate-300"
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-sm border border-white/30"
                        style={{backgroundColor: i.hex}}
                      />
                      {i.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
