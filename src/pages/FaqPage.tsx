import React, {useMemo, useState} from 'react';
import {
  ChevronDown,
  Cpu,
  Download,
  ExternalLink,
  Mail,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {FAQ_ITEMS, SITE_META} from '../data/skylineData';
import type {RouteId} from '../App';

interface FaqPageProps {
  onNavigate: (route: RouteId) => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({onNavigate}) => {
  const [query, setQuery] = useState('');
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FAQ_ITEMS;
    return FAQ_ITEMS.filter(
      (item) =>
        item.q.toLowerCase().includes(q) ||
        item.a.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div className="space-y-10 max-w-4xl mx-auto">
      {/* Header */}
      <div className="space-y-2">
        <p className="text-xs font-display font-bold tracking-[0.22em] text-rose-300 uppercase">
          PILOT SUPPORT &amp; OPEN TESTING DESK
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-white">
          FAQ &amp; Support
        </h1>
        <p className="text-sm sm:text-base text-slate-300">
          Answers to the most common questions about Open Testing, controls, performance tuning, secret unlocks, and offline data privacy.
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search FAQ (e.g. aerobatics, gamepad, battery, SPECTRE-X9, caldera)..."
          className="w-full min-h-[46px] pl-11 pr-4 rounded-2xl aero-panel text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-400"
        />
      </div>

      {/* Accordion */}
      <div className="space-y-3">
        {filtered.map((item, idx) => {
          const isOpen = openIdx === idx || query.trim().length > 0;
          return (
            <div key={item.q} className="aero-panel rounded-2xl overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen && !query ? null : idx)}
                aria-expanded={isOpen}
                className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.03] transition-colors"
              >
                <div className="space-y-1">
                  <span className="text-[10px] font-mono-num font-bold uppercase tracking-wider text-sky-400">
                    {item.tag}
                  </span>
                  <h2 className="font-display text-sm sm:text-base font-bold text-white">
                    {item.q}
                  </h2>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-sky-300' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/8">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Performance & Support Cards */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="aero-panel rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2 font-display text-base font-bold text-white">
            <Cpu className="w-5 h-5 text-sky-400" />
            <span>Performance &amp; Battery Tuning</span>
          </div>
          <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
            <li>
              <strong className="text-white">Balanced Mode (Default):</strong> Smooth 60 FPS with automatic adaptive resolution scaling on high-DPI Android displays.
            </li>
            <li>
              <strong className="text-white">Cool Mode:</strong> Caps frame pacing cleanly for ultra-cool temperatures and extended battery life during long flights.
            </li>
            <li>
              <strong className="text-white">Graphics Quality:</strong> Switch between High, Medium, and Low anytime from the Pause Menu.
            </li>
          </ul>
        </div>

        <div className="aero-card-active rounded-2xl p-6 space-y-3 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-display text-base font-bold text-white">
              <Mail className="w-5 h-5 text-sky-300" />
              <span>Open Testing Feedback &amp; Bug Reports</span>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">
              Spotted an issue on your Android device or have an idea for a new aircraft or mission? Reach out directly to <strong>{SITE_META.developer}</strong> — include your device model and build version ({SITE_META.version}).
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 pt-2">
            <a
              href={`mailto:${SITE_META.supportEmail}?subject=SKYLINE%20ZERO%20Open%20Testing%20Feedback`}
              className="min-h-[40px] px-4 py-2 rounded-xl aero-btn-primary text-slate-950 font-display font-bold text-xs tracking-wider inline-flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email Hemlani Digital</span>
            </a>
            <a
              href={SITE_META.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] px-4 py-2 rounded-xl aero-btn-glass text-white font-display font-semibold text-xs tracking-wider inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5 text-sky-300" />
              <span>Play Store Listing</span>
            </a>
          </div>
        </div>
      </div>

      {/* Legal & Privacy Card */}
      <div className="aero-panel rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
          <div className="text-xs text-slate-300">
            <strong className="text-white">Zero Ads · Zero Tracking · 100% Offline Gameplay</strong>
            <div>All progress is stored locally on your device.</div>
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs font-semibold">
          <a
            href={SITE_META.privacyPolicyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-300 hover:text-sky-200 inline-flex items-center gap-1"
          >
            <span>Privacy Policy</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <span className="text-white/20">·</span>
          <button
            type="button"
            onClick={() => onNavigate('terms')}
            className="text-sky-300 hover:text-sky-200 cursor-pointer"
          >
            Terms of Service
          </button>
        </div>
      </div>
    </div>
  );
};
