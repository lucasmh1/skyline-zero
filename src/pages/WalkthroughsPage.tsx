import React, {useMemo, useState} from 'react';
import {
  Clock,
  CloudLightning,
  Compass,
  Flag,
  Ghost,
  Plane,
  Search,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';
import {
  FREE_FLIGHT_MODES,
  MISSIONS_LIST,
  type MissionCategory,
} from '../data/skylineData';

type FilterOption = 'All' | MissionCategory | 'Storm';

const FILTERS: FilterOption[] = [
  'All',
  'Obstacle Challenge',
  'Cargo',
  'Checkpoint',
  'Precision Landing',
  'VIP Charter',
  'Time Trial',
  'Storm',
];

export const WalkthroughsPage: React.FC = () => {
  const [filter, setFilter] = useState<FilterOption>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MISSIONS_LIST.filter((m) => {
      if (filter === 'Storm' && !m.storm) return false;
      if (filter !== 'All' && filter !== 'Storm' && m.category !== filter) return false;
      if (!q) return true;
      return (
        m.title.toLowerCase().includes(q) ||
        m.route.toLowerCase().includes(q) ||
        m.tips.toLowerCase().includes(q) ||
        m.startPad.toLowerCase().includes(q) ||
        m.recommendedCraft.toLowerCase().includes(q)
      );
    });
  }, [filter, query]);

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="space-y-2">
        <p className="text-xs font-display font-bold tracking-[0.22em] text-amber-400 uppercase">
          CAMPAIGN OPERATIONS &amp; TIMED GAUNTLETS
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-white">
          Mission Walkthroughs (All 22 Ops)
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl">
          Every contract, obstacle course, storm evac, and carrier qualification — complete with Par Times, payouts, best aircraft picks, and S-Rank lines.
        </p>
      </div>

      {/* S-RANK & GHOST RACER STRATEGY STRIP */}
      <section className="grid md:grid-cols-3 gap-4">
        <div className="aero-card-amber rounded-2xl p-4 flex items-start gap-3">
          <Trophy className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
          <div className="text-xs leading-relaxed">
            <div className="font-display font-bold text-white text-sm">S-Rank Rules</div>
            <p className="text-slate-200 mt-0.5">
              Beat <strong>Par Time</strong> with <strong>zero collisions</strong>. In Obstacle Challenges, each pylon graze adds <span className="font-mono-num text-rose-300 font-bold">+2s</span> and resets your 5× Streak.
            </p>
          </div>
        </div>

        <div className="aero-card-active rounded-2xl p-4 flex items-start gap-3">
          <Target className="w-5 h-5 text-sky-300 shrink-0 mt-0.5" />
          <div className="text-xs leading-relaxed">
            <div className="font-display font-bold text-white text-sm">Bullseye &amp; Ghost Racer</div>
            <p className="text-slate-200 mt-0.5">
              Thread dead-center through rings for <span className="font-mono-num text-sky-300 font-bold">+120 Bullseye</span> bonuses. Your PB line is saved automatically as a live holographic <Ghost className="w-3 h-3 inline text-cyan-300" /> Ghost Aircraft!
            </p>
          </div>
        </div>

        <div className="aero-card-emerald rounded-2xl p-4 flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
          <div className="text-xs leading-relaxed">
            <div className="font-display font-bold text-white text-sm">Daily Flight Challenge</div>
            <p className="text-slate-200 mt-0.5">
              Check the Main Menu daily directive for a featured op paying <span className="font-mono-num text-emerald-300 font-bold">+1,500–1,800 CR</span> and <span className="font-mono-num text-emerald-300 font-bold">+350–400 XP</span> bonus!
            </p>
          </div>
        </div>
      </section>

      {/* SEARCH & CATEGORY FILTER BAR */}
      <div className="aero-panel rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                  active
                    ? f === 'Obstacle Challenge'
                      ? 'aero-btn-amber text-slate-950 font-bold'
                      : 'aero-btn-primary text-slate-950 font-bold'
                    : 'bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {f === 'Storm' ? '⚡ Storm Ops' : f}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search mission, pad, or craft..."
            className="w-full min-h-[38px] pl-9 pr-3 rounded-xl bg-[#070C17] border border-white/15 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
          />
        </div>
      </div>

      {/* 22 MISSION CARDS */}
      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((m) => {
          const isObstacle = m.category === 'Obstacle Challenge';
          return (
            <article
              key={m.index}
              className={`rounded-2xl p-5 flex flex-col justify-between gap-4 ${
                m.storm
                  ? 'aero-card border-cyan-400/35'
                  : isObstacle
                    ? 'aero-card border-amber-400/25'
                    : 'aero-card'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                      <span
                        className={`font-mono-num font-bold ${
                          isObstacle ? 'text-amber-300' : 'text-sky-400'
                        }`}
                      >
                        OP {String(m.index).padStart(2, '0')}
                      </span>
                      <span className="text-white/25">·</span>
                      <span className="text-slate-300 inline-flex items-center gap-1">
                        {isObstacle && <Flag className="w-3 h-3 text-amber-300" />}
                        {m.typeLabel}
                      </span>
                      {m.storm && (
                        <span className="px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-400/40 text-[10px] font-bold text-cyan-200 inline-flex items-center gap-1">
                          <CloudLightning className="w-3 h-3" />
                          STORM
                        </span>
                      )}
                    </div>
                    <h2 className="font-display text-lg font-bold text-white mt-1">
                      {m.title}
                    </h2>
                    <div className="text-xs text-slate-400 mt-0.5">{m.route}</div>
                  </div>

                  <span
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-display font-bold tracking-wider uppercase shrink-0 ${
                      m.difficulty === 'Expert'
                        ? 'bg-rose-500/15 border border-rose-400/40 text-rose-300'
                        : m.difficulty === 'Advanced'
                          ? 'bg-amber-500/15 border border-amber-400/40 text-amber-300'
                          : 'bg-emerald-500/15 border border-emerald-400/40 text-emerald-300'
                    }`}
                  >
                    {m.difficulty}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed bg-[#070C17]/75 border border-white/8 rounded-xl p-3.5">
                  {m.tips}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-white/10 text-[11px]">
                <div>
                  <div className="text-slate-500 text-[10px]">Start Pad</div>
                  <div className="text-slate-200 font-medium truncate">{m.startPad}</div>
                </div>
                <div>
                  <div className="text-slate-500 text-[10px] flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    Par / Limit
                  </div>
                  <div className="font-mono-num text-amber-300 font-bold">
                    {m.parSec}s <span className="text-slate-400 font-normal">/ {m.timeLimitSec}s</span>
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 text-[10px]">Base Payout</div>
                  <div className="font-mono-num text-emerald-300 font-bold">
                    {m.credits.toLocaleString()} CR · {m.xp} XP
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 text-[10px] flex items-center gap-1">
                    <Plane className="w-3 h-3" />
                    Best Craft
                  </div>
                  <div className="text-sky-300 font-semibold truncate">{m.recommendedCraft}</div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="aero-panel rounded-2xl p-10 text-center text-sm text-slate-400">
          No operations match “{query}”. Try clearing the search filter.
        </div>
      )}

      {/* 3 FREE FLIGHT LAUNCH MODES */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-white flex items-center gap-2">
          <Compass className="w-5 h-5 text-sky-400" />
          <span>3 Open Sandbox Free Flight Launches</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          {FREE_FLIGHT_MODES.map((ff) => (
            <div key={ff.name} className="aero-panel rounded-2xl p-5 space-y-2">
              <div className="text-[11px] font-mono-num text-sky-300 font-semibold">
                {ff.atmosphere}
              </div>
              <h3 className="font-display text-lg font-bold text-white">{ff.name}</h3>
              <div className="text-xs text-amber-300 font-medium">Launch: {ff.pad}</div>
              <p className="text-xs text-slate-300 leading-relaxed pt-1">{ff.note}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
