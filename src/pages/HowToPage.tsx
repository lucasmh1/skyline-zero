import {useState} from 'react';
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  Flame,
  Gamepad2,
  Gift,
  Keyboard,
  Map as MapIcon,
  Radio,
  Shield,
  Smartphone,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import {PILOT_RANKS, SPECTRE_DAILY_PARTS} from '../data/skylineData';

type ControlTab = 'touch' | 'keyboard' | 'gamepad';

const TOUCH_CONTROLS = [
  {name: 'Left Thumb Stick', desc: 'Pitch & Roll / Bank steering (supports Assisted executive mode or Pro responsive mode in Settings).'},
  {name: 'Right Throttle Slider', desc: 'Forward cruise thrust with 25% / 50% / 75% detents (slide down past zero or tap BRK to airbrake).'},
  {name: 'Vertical Lift (UP / DN)', desc: 'Tilt-rotor vertical climb and controlled hover descent for rooftop & carrier touchdowns.'},
  {name: 'BOOST Button', desc: 'Fires plasma afterburners — watch the live peripheral Boost charge fill rising inside the button.'},
  {name: 'Landing Assist (SYS / L)', desc: 'Automatically dampens horizontal drift and cushions vertical sink rate when approaching a landing pad.'},
  {name: 'TILT AXIS (Optional)', desc: 'Toggle gyro tilt steering right on the HUD or Settings; tap ZERO / Calibrate while holding comfortably.'},
];

const KEYBOARD_BINDINGS = [
  {keys: 'W / S or ↑ / ↓', action: 'Pitch down / up (pushing W on pad gently engages cruise throttle)'},
  {keys: 'A / D or ← / →', action: 'Bank / Turn left & right'},
  {keys: ', / .', action: 'Fine Yaw rudder left / right'},
  {keys: 'Space or R', action: 'Vertical Lift UP (VTOL climb)'},
  {keys: 'Left Ctrl or F', action: 'Vertical Lift DOWN (VTOL descent)'},
  {keys: 'E / Q', action: 'Increase / Decrease cruise throttle'},
  {keys: 'Shift', action: 'Afterburner Boost'},
  {keys: 'B', action: 'Airbrake & zero throttle'},
  {keys: 'L', action: 'Toggle Landing Assist'},
  {keys: 'C', action: 'Cycle Camera (Chase / Cockpit / Cinematic)'},
  {keys: 'K', action: 'Cycle Airshow Wingtip Smoke Trail colors'},
  {keys: 'J', action: 'Launch Aerial Fireworks Salvo'},
  {keys: 'X / Z / V', action: '6-DOF Aerobatics (UDAMREE 1X & SPECTRE-X9 only): X = 360° Loop, Z = Left Roll, V = Right Roll'},
];

const GAMEPAD_MAPPINGS = [
  {input: 'Left Stick', action: 'Pitch & Roll / Bank Steering'},
  {input: 'Right Stick / Triggers', action: 'Forward Cruise Throttle & Vertical VTOL Lift'},
  {input: 'Bumpers (LB / RB)', action: 'Afterburner Boost & Airbrake'},
  {input: 'Face Buttons', action: 'Landing Assist, Camera Cycle, Smoke Trails & Rescue Flare / Fireworks'},
  {input: 'D-Pad / Special', action: '6-DOF Aerobatic Loop & Barrel Rolls, FM Radio / TAC-SCANNER Cycle'},
  {input: 'Menu / View', action: 'Pause Menu & Fullscreen Tactical Map'},
];

export const HowToPage: React.FC = () => {
  const [ctrlTab, setCtrlTab] = useState<ControlTab>('touch');

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="space-y-2">
        <p className="text-xs font-display font-bold tracking-[0.22em] text-emerald-400 uppercase">
          PILOT TRAINING &amp; SYSTEMS MANUAL
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-white">
          Flight School
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl">
          Master VTOL takeoffs, "BUTTER" landings, stunt chains, 6-DOF aerobatics, Drone Studio photography, and assembling the classified SPECTRE-X9 Phantom.
        </p>
      </div>

      {/* INTERACTIVE CONTROLS SWITCHER */}
      <section className="aero-panel-strong rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              Complete Flight Controls Reference
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Seamlessly switch between Touch, Tilt Axis, Bluetooth/USB Gamepads, and Keyboards.
            </p>
          </div>

          <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-xl p-1">
            {(
              [
                ['touch', 'Mobile Touch', Smartphone],
                ['keyboard', 'Keyboard', Keyboard],
                ['gamepad', 'Gamepad', Gamepad2],
              ] as const
            ).map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                onClick={() => setCtrlTab(id)}
                className={`min-h-[38px] px-3.5 rounded-lg text-xs font-display font-bold tracking-wide inline-flex items-center gap-1.5 cursor-pointer transition-all ${
                  ctrlTab === id
                    ? 'aero-btn-primary text-slate-950'
                    : 'text-slate-300 hover:text-white hover:bg-white/6'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {ctrlTab === 'touch' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {TOUCH_CONTROLS.map((c) => (
              <div key={c.name} className="aero-card rounded-2xl p-4 space-y-1.5">
                <div className="font-display text-sm font-bold text-sky-300">{c.name}</div>
                <p className="text-xs text-slate-300 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        )}

        {ctrlTab === 'keyboard' && (
          <div className="grid sm:grid-cols-2 gap-2.5">
            {KEYBOARD_BINDINGS.map((b) => (
              <div
                key={b.keys}
                className="aero-card rounded-xl px-4 py-3 flex items-center justify-between gap-4"
              >
                <span className="px-2.5 py-1 rounded-lg bg-sky-500/15 border border-sky-400/35 font-mono-num text-xs font-bold text-sky-200 whitespace-nowrap shrink-0">
                  {b.keys}
                </span>
                <span className="text-xs text-slate-200 text-right">{b.action}</span>
              </div>
            ))}
          </div>
        )}

        {ctrlTab === 'gamepad' && (
          <div className="space-y-4">
            <div className="aero-card-emerald rounded-xl p-3.5 text-xs text-emerald-100 flex items-center gap-2.5">
              <Gamepad2 className="w-4 h-4 text-emerald-300 shrink-0" />
              <span>
                Pair any standard Bluetooth or USB controller (Xbox, PlayStation, Backbone, 8BitDo) — SKYLINE ZERO auto-detects it and shows a <strong>PAD</strong> indicator on your HUD.
              </span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {GAMEPAD_MAPPINGS.map((g) => (
                <div key={g.input} className="aero-card rounded-xl p-4 space-y-1">
                  <div className="font-mono-num text-xs font-bold text-amber-300">{g.input}</div>
                  <div className="text-xs text-slate-200 leading-relaxed">{g.action}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* BUTTER LANDING GUIDE + STUNTS & DISPATCH */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Butter Landing */}
        <section className="aero-panel rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-display font-bold tracking-[0.18em] text-amber-300 uppercase">
                PRECISION TOUCHDOWN TECHNIQUE
              </p>
              <h2 className="font-display text-xl font-bold text-white mt-0.5">
                How to Nail “BUTTER” Landings (+150 CR)
              </h2>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-amber-500/18 border border-amber-400/45 font-mono-num text-xs font-bold text-amber-300">
              +150 CR
            </span>
          </div>

          <ol className="space-y-3">
            {[
              'Approach any illuminated helipad at under 60 km/h and align with the pulsing cyan approach rings.',
              'Cut forward throttle or hold Airbrake (B), then engage Landing Assist (L) once within ~70 m of the pad.',
              'Feather Vertical Down gently so your sink rate stays below 2.0 m/s right at touchdown.',
              'In Free Flight, smooth landings grade as CLEAN (+75 CR) or BUTTER (+150 CR) and progress Velvet Touchdown & Master Deck Aviator medals!',
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-200">
                <span className="w-6 h-6 rounded-lg bg-sky-500/18 border border-sky-400/40 font-mono-num text-xs font-bold text-sky-300 flex items-center justify-center shrink-0 mt-0.5">
                  0{i + 1}
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Stunts, Rings, Dispatch & Stadium Warning */}
        <section className="aero-panel rounded-3xl p-6 space-y-4">
          <div>
            <p className="text-[11px] font-display font-bold tracking-[0.18em] text-sky-400 uppercase">
              FREE FLIGHT SANDBOX SYSTEMS
            </p>
            <h2 className="font-display text-xl font-bold text-white mt-0.5">
              Stunt Chains, Slipstream Rings &amp; Live Dispatch
            </h2>
          </div>

          <div className="space-y-3 text-xs text-slate-200 leading-relaxed">
            <div className="aero-card rounded-xl p-3.5 flex items-start gap-3">
              <Zap className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">Aero-Boost Slipstream Rings:</strong> Flying through floating rings instantly restores <span className="font-mono-num text-sky-300 font-bold">+45% Boost Energy</span>, delivers a forward speed surge, and builds streak chimes.
              </div>
            </div>
            <div className="aero-card rounded-xl p-3.5 flex items-start gap-3">
              <Flame className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">Stunt Combo Chains (×4+ Multiplier):</strong> Chain skyscraper near-misses, low ocean skims, under-bridge passes, and 6-DOF loops/rolls. Fly clean to bank big Credit payouts — hard crashes break an unbanked chain!
              </div>
            </div>
            <div className="aero-card rounded-xl p-3.5 flex items-start gap-3">
              <Radio className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">Live Radio Dispatch:</strong> Listen for Medevac, Sea Rescue Flare Drops, and Storm Recon beacons. Fly within <span className="font-mono-num text-emerald-300 font-bold">85 m</span> of stranded vessels to drop a Rescue Flare for bonus Credits &amp; XP.
              </div>
            </div>
            <div className="rounded-xl bg-rose-500/12 border border-rose-400/40 p-3.5 flex items-start gap-3">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <div className="text-rose-100">
                <strong className="text-rose-300">No-Landing Zone — Aurelia Grand Stadium:</strong> Descending slowly below <span className="font-mono-num font-bold">46 m</span> over the pitch triggers the Stadium Penalty Buzzer (*"Please do not interfere."*) and lifts you out!
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 7-DAY CLASSIFIED SPECTRE-X9 PHANTOM ASSEMBLY GUIDE */}
      <section className="aero-card-emerald rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-display font-bold tracking-[0.2em] text-emerald-300 uppercase">
              <Shield className="w-4 h-4" />
              <span>CLASSIFIED 7-DAY COLLECTOR UNLOCK</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              How to Unlock SPECTRE-X9 Phantom (0 CR)
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/85 max-w-2xl">
              Claim your Daily Collector Supply Drop from the Main Menu across 7 separate days to assemble all 7 classified components (plus <span className="font-mono-num font-bold text-emerald-200">12,900 CR</span> in bonus drops!).
            </p>
          </div>
          <img
            src="./media/shot-spectre.webp"
            alt="SPECTRE-X9 Phantom"
            className="w-44 h-24 rounded-xl object-cover border border-emerald-400/40 shadow-lg hidden sm:block"
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {SPECTRE_DAILY_PARTS.map((item) => (
            <div
              key={item.day}
              className={`rounded-2xl p-4 border ${
                item.day === 7
                  ? 'bg-emerald-500/20 border-emerald-300/70 sm:col-span-2'
                  : 'bg-[#071411]/70 border-emerald-400/25'
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-mono-num font-bold text-emerald-300 flex items-center gap-1.5">
                  <Gift className="w-3.5 h-3.5" />
                  DAY {item.day} · {item.code}
                </span>
                <span className="font-mono-num font-bold text-amber-300">
                  +{item.credits.toLocaleString()} CR
                </span>
              </div>
              <div className="font-display text-sm font-bold text-white leading-snug">
                {item.part}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DRONE STUDIO, TACTICAL MAP & PILOT RANKS */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-4">
          <div className="aero-panel rounded-2xl p-5 space-y-2">
            <div className="flex items-center gap-2 font-display text-base font-bold text-white">
              <Camera className="w-4 h-4 text-amber-300" />
              <span>Drone Studio (Photo Mode)</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Tap the Camera icon in flight (or press <span className="font-mono-num text-sky-300">P</span>) to freeze your aircraft mid-air, orbit freely, tweak FOV or time-of-day lighting, and tap <strong>Capture</strong> to save clean PNG shots straight to <span className="font-mono-num text-emerald-300">Pictures/SkylineZero</span>.
            </p>
          </div>

          <div className="aero-panel rounded-2xl p-5 space-y-2">
            <div className="flex items-center gap-2 font-display text-base font-bold text-white">
              <MapIcon className="w-4 h-4 text-sky-400" />
              <span>Tactical Map &amp; Fast Travel</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Expand the Tactical Map in Free Flight to set a glowing amber <strong>Nav-Lock AR Beacon</strong> on any district or <strong>Fast Travel</strong> instantly to all 17 Landing Pads.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 aero-panel rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-display text-base font-bold text-white">
              <Trophy className="w-4 h-4 text-amber-300" />
              <span>Pilot Rank Progression</span>
            </div>
            <span className="text-xs text-slate-400">Earn XP via Missions, Discoveries &amp; Medals</span>
          </div>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {PILOT_RANKS.map((r) => (
              <div
                key={r.level}
                className="aero-card rounded-xl px-3.5 py-2.5 flex items-center justify-between"
              >
                <span className="flex items-center gap-2 font-display text-sm font-bold text-white">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                  {r.title}
                </span>
                <span className="font-mono-num text-xs font-bold text-sky-300">
                  Level {r.level}
                </span>
              </div>
            ))}
          </div>
          <div className="text-[11px] text-slate-400 flex items-center gap-1.5 pt-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span>Higher Pilot Levels unlock advanced craft like TITAN-4 (Lv.4), KESTREL-V8 (Lv.5), and SOLARIS-ZERO Apex (Lv.6).</span>
          </div>
        </div>
      </div>
    </div>
  );
};
