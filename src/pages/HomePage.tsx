import React, {useState} from 'react';
import {motion} from 'motion/react';
import {
  ArrowRight,
  Compass,
  Download,
  Gamepad2,
  GraduationCap,
  HelpCircle,
  Map as MapIcon,
  Plane,
  Play,
  Radio,
  ShieldCheck,
  Sparkles,
  Trophy,
  WifiOff,
  X,
} from 'lucide-react';
import {SITE_META} from '../data/skylineData';
import type {RouteId} from '../App';

interface HomePageProps {
  onNavigate: (route: RouteId) => void;
}

const GALLERY_ITEMS = [
  {
    src: './media/shot-udamree.webp',
    title: 'UDAMREE 1X · 6-DOF Hyper-Jet Aerobatics',
    caption: 'Perform uncapped 360° loops, barrel rolls, and inverted climbs above the Aurelia skyline.',
    badge: '6-DOF STUNT',
  },
  {
    src: './media/shot-caldera.webp',
    title: 'Obsidian Caldera Secret Volcano Lair',
    caption: 'Blast straight north out of the hollow volcanic foundry into open coastal storms.',
    badge: 'SECRET LAIR',
  },
  {
    src: './media/shot-carrier.webp',
    title: 'USS Vanguard (CVN-09) Naval Deck Ops',
    caption: 'Fly 1.3 km offshore to qualify on the illuminated nuclear carrier flight deck.',
    badge: 'CARRIER OPS',
  },
  {
    src: './media/shot-spectre.webp',
    title: 'SPECTRE-X9 Phantom · Black-Ops Stealth VTOL',
    caption: 'Collect 7 Daily Supply Drop components to assemble the classified quad-rotor with VHF TAC-SCANNER.',
    badge: 'CLASSIFIED',
  },
  {
    src: './media/shot-garage.webp',
    title: '3D Aerospace Showroom & Paint Bay',
    caption: 'Inspect your fleet on a motorized turntable with metallic paints, finishes, liveries, and neon thruster FX.',
    badge: '3D GARAGE',
  },
  {
    src: './media/pilot-profile.webp',
    title: "Pilot's Passport & 20 Hall of Honor Awards",
    caption: 'Track 14 hidden Easter eggs, landmarks, stunt spots, and commemorative engraved plaques.',
    badge: 'EXPLORATION',
  },
];

export const HomePage: React.FC<HomePageProps> = ({onNavigate}) => {
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<(typeof GALLERY_ITEMS)[number] | null>(null);

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* FULL-BLEED CINEMATIC HERO */}
      <section className="relative overflow-hidden rounded-3xl aero-panel-strong border-sky-400/25">
        <div className="absolute inset-0">
          <img
            src="./media/hero-banner.webp"
            alt="SKYLINE ZERO luxury electric VTOL flying above the Aurelia coastal metropolis"
            className="w-full h-full object-cover object-center opacity-55 scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/70 to-[#070B14]/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070B14]/95 via-[#070B14]/65 to-transparent" />
        </div>

        <div className="relative z-10 px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20 grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/45 text-emerald-300 text-xs font-display font-bold tracking-wider">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
                GOOGLE PLAY PRODUCTION · OPEN TESTING LIVE
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/12 border border-sky-400/30 text-sky-200 font-mono-num text-xs font-semibold">
                {SITE_META.version} · ANDROID
              </span>
            </div>

            <div className="space-y-3">
              <p className="font-display text-xs sm:text-sm font-semibold tracking-[0.26em] text-sky-400 uppercase">
                HEMLANI DIGITAL PRESENTS
              </p>
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[0.98] drop-shadow-[0_4px_28px_rgba(56,189,248,0.28)]">
                SKYLINE ZERO
              </h1>
              <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
                Own the skies. Build your legacy. Pilot <strong className="text-white">7 futuristic electric VTOL &amp; hyper-stunt aircraft</strong> across a living <strong className="text-sky-300">4.8 km × 4.8 km coastal metropolis</strong> — 100% offline with zero ads and zero tracking.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={SITE_META.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[50px] px-6 py-3 rounded-xl aero-btn-primary text-slate-950 font-display font-bold text-sm tracking-wider inline-flex items-center gap-2.5"
              >
                <Download className="w-4 h-4" />
                <span>Get It on Google Play</span>
              </a>

              <button
                type="button"
                onClick={() => setShowVideoModal(true)}
                className="min-h-[50px] px-5 py-3 rounded-xl aero-btn-glass text-white font-display font-semibold text-sm tracking-wider inline-flex items-center gap-2 cursor-pointer"
              >
                <Play className="w-4 h-4 text-sky-300 fill-sky-300/30" />
                <span>Studio Intro</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('walkthroughs')}
                className="min-h-[50px] px-5 py-3 rounded-xl aero-btn-glass text-amber-200 border-amber-400/35 hover:border-amber-300/60 font-display font-semibold text-sm tracking-wider inline-flex items-center gap-2 cursor-pointer"
              >
                <Trophy className="w-4 h-4 text-amber-300" />
                <span>22 Mission Guides</span>
              </button>
            </div>
          </div>

          {/* Right-Side Privacy & Telemetry Trust Card */}
          <div className="lg:col-span-4 aero-panel rounded-2xl p-5 space-y-3.5">
            <div className="flex items-center gap-3 pb-3 border-b border-white/10">
              <img
                src="./media/app-icon-512.png"
                alt="SKYLINE ZERO App Icon"
                className="w-12 h-12 rounded-xl border border-sky-300/35 shadow-[0_0_18px_rgba(56,189,248,0.3)]"
              />
              <div>
                <div className="font-display font-bold text-white text-sm tracking-wide">
                  SKYLINE ZERO: VTOL Flight
                </div>
                <div className="font-mono-num text-[11px] text-slate-400">
                  {SITE_META.packageId}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-xl bg-white/5 border border-white/8 p-2.5 flex items-center gap-2">
                <WifiOff className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-slate-200 font-medium">100% Offline</span>
              </div>
              <div className="rounded-xl bg-white/5 border border-white/8 p-2.5 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0" />
                <span className="text-slate-200 font-medium">Zero Ads</span>
              </div>
              <div className="rounded-xl bg-white/5 border border-white/8 p-2.5 flex items-center gap-2">
                <Gamepad2 className="w-4 h-4 text-amber-300 shrink-0" />
                <span className="text-slate-200 font-medium">Gamepad Ready</span>
              </div>
              <div className="rounded-xl bg-white/5 border border-white/8 p-2.5 flex items-center gap-2">
                <Radio className="w-4 h-4 text-rose-300 shrink-0" />
                <span className="text-slate-200 font-medium">19 FM + VHF</span>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed">
              No accounts, no trackers, no paywalls. Requires Android 8.0+ (API 26) and supports touch, phone tilt axis, Bluetooth/USB gamepads, and keyboard.
            </p>
          </div>
        </div>

        {/* Bottom Telemetry Strip */}
        <div className="relative z-10 border-t border-white/10 bg-[#060A13]/85 px-6 py-4 sm:px-10 grid grid-cols-2 sm:grid-cols-5 gap-4">
          {[
            {val: '4.8 × 4.8 km', label: 'Open Coastal World'},
            {val: '7 Aircraft', label: 'VTOL + 6-DOF Jets'},
            {val: '22 Ops + 3', label: 'Missions & Free Flight'},
            {val: '17 Pads · 14', label: 'Helipads & Secrets'},
            {val: '19 FM + 3 VHF', label: 'Offline Radio Network'},
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-mono-num text-base sm:text-lg font-bold text-white">
                {stat.val}
              </div>
              <div className="text-[11px] text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* QUICK-JUMP COMMAND PORTALS */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-display font-bold tracking-[0.2em] text-sky-400 uppercase">
              PILOT COMMAND COMPANION
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
              Everything You Need to Master Aurelia
            </h2>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            {
              route: 'aircraft' as RouteId,
              icon: Plane,
              accent: 'text-sky-400',
              title: 'Aircraft Hangar',
              desc: 'Compare all 7 craft, preview paints & calculate upgrade costs.',
            },
            {
              route: 'how-to' as RouteId,
              icon: GraduationCap,
              accent: 'text-emerald-400',
              title: 'Flight School',
              desc: 'Touch/Gamepad/Keyboard maps, Butter landings & SPECTRE-X9 unlock.',
            },
            {
              route: 'walkthroughs' as RouteId,
              icon: Trophy,
              accent: 'text-amber-300',
              title: '22 Walkthroughs',
              desc: 'Par times, S-Rank lines, payouts & Obstacle Challenge tips.',
            },
            {
              route: 'world' as RouteId,
              icon: MapIcon,
              accent: 'text-cyan-300',
              title: 'World Atlas',
              desc: 'Interactive radar map, 17 pads, spoiler-free Easter eggs & FM dial.',
            },
            {
              route: 'faq' as RouteId,
              icon: HelpCircle,
              accent: 'text-rose-300',
              title: 'FAQ & Support',
              desc: 'Performance tuning, Drone Studio saves, Open Testing feedback.',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.route}
                type="button"
                onClick={() => onNavigate(card.route)}
                className="aero-card rounded-2xl p-5 text-left flex flex-col justify-between gap-4 cursor-pointer group"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-white/6 border border-white/12 flex items-center justify-center">
                    <Icon className={`w-5 h-5 ${card.accent}`} />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-white group-hover:text-sky-300 transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed mt-1">{card.desc}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-display font-semibold text-sky-300">
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* MEDIA GALLERY SHOWCASE */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-display font-bold tracking-[0.2em] text-amber-400 uppercase">
              AURELIA AIRSPACE GALLERY
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
              From Glass Spires to Volcanic Foundries
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('world')}
            className="text-xs font-display font-bold tracking-wider text-sky-300 hover:text-sky-200 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Compass className="w-4 h-4" />
            <span>Open Interactive World Atlas</span>
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {GALLERY_ITEMS.map((item) => (
            <motion.button
              key={item.title}
              type="button"
              whileHover={{y: -3}}
              transition={{duration: 0.16}}
              onClick={() => setLightboxItem(item)}
              className="aero-card rounded-2xl overflow-hidden text-left group cursor-pointer flex flex-col"
            >
              <div className="relative aspect-video overflow-hidden bg-[#0A1322]">
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-transparent opacity-80" />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-md bg-[#070B14]/80 border border-sky-400/35 text-[10px] font-display font-bold tracking-widest text-sky-300">
                  {item.badge}
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-sm font-bold text-white group-hover:text-sky-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1">{item.caption}</p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* OPEN TESTING CTA BANNER */}
      <section className="aero-card-amber rounded-3xl p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-display font-bold tracking-[0.2em] text-amber-300 uppercase">
            <Sparkles className="w-4 h-4" />
            <span>PRODUCTION APPROVED · OPEN TESTING</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Ready for Takeoff Over Aurelia Bay?
          </h2>
          <p className="text-sm text-slate-200/90 leading-relaxed">
            Install SKYLINE ZERO free on Android via Google Play Open Testing. No sign-ups, no ads, and full offline play on flights, commutes, or couch gamepad sessions.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={SITE_META.playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] px-6 py-3 rounded-xl aero-btn-amber text-slate-950 font-display font-bold text-sm tracking-wider inline-flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Download on Google Play</span>
          </a>
        </div>
      </section>

      {/* STUDIO INTRO VIDEO MODAL */}
      {showVideoModal && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setShowVideoModal(false)}
        >
          <div
            className="relative w-full max-w-4xl aero-panel-strong rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <span className="font-display text-sm font-bold tracking-wider text-white">
                HEMLANI DIGITAL · SKYLINE ZERO STUDIO INTRO
              </span>
              <button
                type="button"
                onClick={() => setShowVideoModal(false)}
                aria-label="Close video"
                className="w-9 h-9 rounded-lg aero-btn-glass flex items-center justify-center text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <video
              src="./media/studio-intro.mp4"
              controls
              autoPlay
              playsInline
              className="w-full aspect-video bg-black"
            />
          </div>
        </div>
      )}

      {/* IMAGE LIGHTBOX MODAL */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-4xl aero-panel-strong rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxItem.src}
              alt={lightboxItem.title}
              className="w-full max-h-[75vh] object-contain bg-[#050811]"
            />
            <div className="p-4 sm:p-5 flex items-start justify-between gap-4 border-t border-white/10">
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  {lightboxItem.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">{lightboxItem.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close preview"
                className="w-9 h-9 rounded-lg aero-btn-glass flex items-center justify-center text-slate-200 shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
