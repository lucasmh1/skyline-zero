export const SITE_META = {
  title: 'SKYLINE ZERO',
  tagline: 'Futuristic Electric VTOL Flight & Coastal Sandbox',
  developer: 'Hemlani Digital',
  version: 'v1.5.1',
  packageId: 'com.skylinezero.game',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.skylinezero.game',
  privacyPolicyUrl: 'https://lucasmh1.github.io/privacy-policies/skyline-zero/',
  supportEmail: 'lucas.hemlani@gmail.com',
  repoUrl: 'https://github.com/lucasmh1/skyline-zero-android',
} as const;

export interface AircraftEntry {
  id: string;
  name: string;
  designation: string;
  role: string;
  unlockLabel: string;
  price: number;
  unlockLevel: number;
  isSecret?: boolean;
  isAerobatic?: boolean;
  scannerOnly?: boolean;
  defaultPaintName: string;
  defaultPaintHex: string;
  defaultFxName: string;
  defaultFxHex: string;
  image: string;
  stats: {
    power: number;
    speed: number;
    vtol: number;
    handling: number;
    boostSec: number;
    energy: number;
    armor: number;
    efficiency: number;
  };
  special: string;
}

export const AIRCRAFT_LIST: AircraftEntry[] = [
  {
    id: 'aero_x1_vanguard',
    name: 'AERO-X1 Vanguard',
    designation: 'LX-VTOL MK I',
    role: 'Executive Electric VTOL',
    unlockLabel: 'Free · Level 1',
    price: 0,
    unlockLevel: 1,
    defaultPaintName: 'Glacier Pearl',
    defaultPaintHex: '#CBD5E1',
    defaultFxName: 'Cryo Sapphire',
    defaultFxHex: '#38BDF8',
    image: './media/hero-banner.webp',
    stats: {
      power: 52,
      speed: 74,
      vtol: 58,
      handling: 64,
      boostSec: 5.5,
      energy: 54,
      armor: 100,
      efficiency: 58,
    },
    special: 'Balanced starter VTOL; great for early deliveries & precision landings.',
  },
  {
    id: 'stratos_7_eclipse',
    name: 'STRATOS-7 Eclipse',
    designation: 'SP-VTOL AGILE',
    role: 'High-Agility Sport Interceptor',
    unlockLabel: '4,500 CR · Level 2',
    price: 4500,
    unlockLevel: 2,
    defaultPaintName: 'Obsidian Carbon',
    defaultPaintHex: '#1E293B',
    defaultFxName: 'Xenon White',
    defaultFxHex: '#F8FAFC',
    image: './media/shot-garage.webp',
    stats: {
      power: 72,
      speed: 96,
      vtol: 66,
      handling: 84,
      boostSec: 7.0,
      energy: 66,
      armor: 90,
      efficiency: 68,
    },
    special: 'Forward-swept carbon frame engineered for razor-tight downtown & canyon slaloms.',
  },
  {
    id: 'titan_4_valkyrie',
    name: 'TITAN-4 Valkyrie',
    designation: 'HV-VTOL CHARTER',
    role: 'Heavy Luxury & Cargo Transport',
    unlockLabel: '8,200 CR · Level 4',
    price: 8200,
    unlockLevel: 4,
    defaultPaintName: 'Cobalt Sapphire',
    defaultPaintHex: '#0F3D5E',
    defaultFxName: 'Solar Amber',
    defaultFxHex: '#F59E0B',
    image: './media/shot-carrier.webp',
    stats: {
      power: 68,
      speed: 84,
      vtol: 86,
      handling: 62,
      boostSec: 6.5,
      energy: 82,
      armor: 155,
      efficiency: 74,
    },
    special: 'Twin-deck armored charter with heavy rotor lift, 155 HP armor & silky VIP comfort dampening.',
  },
  {
    id: 'kestrel_v8_razor',
    name: 'KESTREL-V8 Razor',
    designation: 'TRJ-VTOL HYPER-SPORT',
    role: 'Twin-Boom Hyper-Sport Canard VTOL',
    unlockLabel: '11,500 CR · Level 5',
    price: 11500,
    unlockLevel: 5,
    defaultPaintName: 'Crimson Aero',
    defaultPaintHex: '#991B1B',
    defaultFxName: 'Solar Amber',
    defaultFxHex: '#F59E0B',
    image: './media/shot-caldera.webp',
    stats: {
      power: 84,
      speed: 114,
      vtol: 78,
      handling: 92,
      boostSec: 8.2,
      energy: 80,
      armor: 112,
      efficiency: 84,
    },
    special: 'Inverted gull-wings, forward canards & 6-blade vectored rear ducted fan with turbo spool-down.',
  },
  {
    id: 'solaris_zero_apex',
    name: 'SOLARIS-ZERO Apex',
    designation: 'HYP-VTOL PROTOTYPE',
    role: 'Flagship Hyper-Luxury VTOL',
    unlockLabel: '15,000 CR · Level 6',
    price: 15000,
    unlockLevel: 6,
    defaultPaintName: 'Solar Gold',
    defaultPaintHex: '#B89B5E',
    defaultFxName: 'Plasma Indigo',
    defaultFxHex: '#818CF8',
    image: './media/hero-banner.webp',
    stats: {
      power: 90,
      speed: 122,
      vtol: 88,
      handling: 90,
      boostSec: 9.0,
      energy: 90,
      armor: 135,
      efficiency: 86,
    },
    special: 'Flagship delta-canard magnetoplasma cruiser; top-tier all-rounder across every contract.',
  },
  {
    id: 'udamree_1x',
    name: 'UDAMREE 1X',
    designation: 'EX-STUNT HYPER-JET',
    role: 'Ultra-Luxury Super Stunt Fighter Jet',
    unlockLabel: '9,500 CR · Level 1',
    price: 9500,
    unlockLevel: 1,
    isAerobatic: true,
    defaultPaintName: 'Imperial Pearl',
    defaultPaintHex: '#F4F1EA',
    defaultFxName: 'Plasma Indigo',
    defaultFxHex: '#818CF8',
    image: './media/shot-udamree.webp',
    stats: {
      power: 96,
      speed: 128,
      vtol: 90,
      handling: 98,
      boostSec: 9.8,
      energy: 92,
      armor: 132,
      efficiency: 90,
    },
    special:
      'Uncapped 6-DOF Aerobatics (360° loops, barrel rolls, inverted flight), active supersonic canards & twin 3D thrust-vectoring petal afterburners.',
  },
  {
    id: 'spectre_x9_phantom',
    name: 'SPECTRE-X9 Phantom',
    designation: 'MIL-VTOL BLACKOPS',
    role: 'Classified Quad-Rotor Stealth VTOL',
    unlockLabel: 'Secret 7-Day Collector Unlock · 0 CR',
    price: 0,
    unlockLevel: 1,
    isSecret: true,
    isAerobatic: true,
    scannerOnly: true,
    defaultPaintName: 'Tactical Dark Green',
    defaultPaintHex: '#283626',
    defaultFxName: 'Cryo Sapphire',
    defaultFxHex: '#38BDF8',
    image: './media/shot-spectre.webp',
    stats: {
      power: 94,
      speed: 126,
      vtol: 92,
      handling: 94,
      boostSec: 9.5,
      energy: 92,
      armor: 175,
      efficiency: 88,
    },
    special:
      'Uncapped 6-DOF Aerobatics, highest armor in Aurelia (175 HP), Encrypted VHF Police & ATC TAC-SCANNER (replaces FM), exclusive Mil-Spec RAM finishes.',
  },
];

export interface UpgradeTrack {
  id: string;
  label: string;
  unit: string;
  baseCost: number;
  multiplier: number;
  effect: string;
}

export const UPGRADE_TRACKS: UpgradeTrack[] = [
  {
    id: 'enginePower',
    label: 'Engine Power',
    unit: 'kW',
    baseCost: 550,
    multiplier: 1.6,
    effect: 'Increases forward electric drive torque and climb acceleration.',
  },
  {
    id: 'maxSpeed',
    label: 'Maximum Speed',
    unit: 'km/h',
    baseCost: 650,
    multiplier: 1.65,
    effect: 'Raises top aerodynamic cruise velocity and turbo ceiling.',
  },
  {
    id: 'verticalThrust',
    label: 'Vertical Thrust',
    unit: 'kN',
    baseCost: 500,
    multiplier: 1.55,
    effect: 'Boosts tilt-rotor lift power for rapid takeoffs & crisp hover stops.',
  },
  {
    id: 'handling',
    label: 'Flight Handling',
    unit: 'deg/s',
    baseCost: 520,
    multiplier: 1.55,
    effect: 'Sharpens pitch, roll, and yaw agility with cleaner stabilization.',
  },
  {
    id: 'boostCapacity',
    label: 'Boost Capacity',
    unit: 'sec',
    baseCost: 600,
    multiplier: 1.6,
    effect: 'Extends afterburner boost duration and lowers energy draw.',
  },
  {
    id: 'energyCapacity',
    label: 'Energy Capacity',
    unit: 'kWh',
    baseCost: 540,
    multiplier: 1.55,
    effect: 'Upgrades solid-state cells for faster boost regeneration.',
  },
  {
    id: 'armor',
    label: 'Composite Armor',
    unit: 'HP',
    baseCost: 480,
    multiplier: 1.5,
    effect: 'Reinforces fuselage against grazing impacts.',
  },
  {
    id: 'efficiency',
    label: 'Flight Efficiency',
    unit: '%',
    baseCost: 500,
    multiplier: 1.55,
    effect: 'Reduces aerodynamic drag for smoother gliding & coasting.',
  },
];

export function computeUpgradeTierCost(track: UpgradeTrack, currentLevel: number): number {
  return Math.round((track.baseCost * Math.pow(track.multiplier, currentLevel)) / 10) * 10;
}

export const GARAGE_PAINTS = [
  {name: 'Glacier Pearl', hex: '#CBD5E1', cost: 0, milSpec: false},
  {name: 'Obsidian Carbon', hex: '#1E293B', cost: 0, milSpec: false},
  {name: 'Imperial Pearl', hex: '#F4F1EA', cost: 0, milSpec: false},
  {name: 'Cobalt Sapphire', hex: '#0F3D5E', cost: 300, milSpec: false},
  {name: 'Titanium Silver', hex: '#94A3B8', cost: 300, milSpec: false},
  {name: 'Midnight Navy', hex: '#172554', cost: 350, milSpec: false},
  {name: 'Crimson Aero', hex: '#991B1B', cost: 450, milSpec: false},
  {name: 'Emerald Slate', hex: '#065F46', cost: 450, milSpec: false},
  {name: 'Solar Gold', hex: '#B89B5E', cost: 600, milSpec: false},
  {name: 'Hyper Amethyst', hex: '#581C87', cost: 650, milSpec: false},
  {name: 'Tactical Dark Green', hex: '#283626', cost: 0, milSpec: true},
  {name: 'Stealth Matte Black', hex: '#14171C', cost: 0, milSpec: true},
];

export const GARAGE_FINISHES = [
  {name: 'Metallic Clearcoat', cost: 0, preview: 'linear-gradient(135deg,#e0f2fe 0%,#64748b 50%,#1e293b 100%)'},
  {name: 'Satin Matte', cost: 350, preview: 'linear-gradient(135deg,#94a3b8 0%,#334155 60%,#1e293b 100%)'},
  {name: 'Stealth Carbon', cost: 550, preview: 'repeating-linear-gradient(135deg,#334155 0px,#334155 2px,#0f172a 2px,#0f172a 4px)'},
  {name: 'Anodized Chrome', cost: 700, preview: 'linear-gradient(135deg,#ffffff 0%,#94a3b8 45%,#f8fafc 60%,#334155 100%)'},
];

export const GARAGE_SKINS = [
  {name: 'Clean Executive', accent: '#94A3B8', cost: 0},
  {name: 'Aero Twin-Stripe', accent: '#38BDF8', cost: 400},
  {name: 'Coastal Rescue', accent: '#F97316', cost: 500},
  {name: 'Apex Competition', accent: '#F59E0B', cost: 650},
  {name: 'Stealth Carbon Grid', accent: '#34D399', cost: 800},
];

export const GARAGE_FX = [
  {name: 'Cryo Sapphire', hex: '#38BDF8', cost: 0},
  {name: 'Xenon White', hex: '#F8FAFC', cost: 300},
  {name: 'Solar Amber', hex: '#F59E0B', cost: 450},
  {name: 'Emerald Ion', hex: '#34D399', cost: 500},
  {name: 'Plasma Indigo', hex: '#818CF8', cost: 600},
];

export const GARAGE_INTERIORS = [
  {name: 'Obsidian Leather', hex: '#18181B', cost: 0},
  {name: 'Ivory Alcantara', hex: '#E7E5E4', cost: 350},
  {name: 'Saddle Cognac', hex: '#7C2D12', cost: 450},
  {name: 'Carbon Telemetry', hex: '#0F172A', cost: 600},
];

export const SPECTRE_DAILY_PARTS = [
  {day: 1, code: 'BLK-01', part: 'Radar-Absorbent Hull Plating', credits: 600},
  {day: 2, code: 'BLK-02', part: 'Silent Quad-Vector Turbines', credits: 900},
  {day: 3, code: 'BLK-03', part: 'Armored Night-Ops Canopy', credits: 1200},
  {day: 4, code: 'BLK-04', part: 'Encrypted TAC-SCANNER Suite', credits: 1600},
  {day: 5, code: 'BLK-05', part: 'Canted Stealth V-Tail & Wings', credits: 2000},
  {day: 6, code: 'BLK-06', part: 'Mil-Spec Matte Coating Core', credits: 2600},
  {day: 7, code: 'BLK-07', part: 'Classified Avionics Core → Assembles SPECTRE-X9!', credits: 4000},
];

export const PILOT_RANKS = [
  {level: 1, title: 'Cadet Aviator'},
  {level: 2, title: 'Coastal Pilot'},
  {level: 3, title: 'Flight Lieutenant'},
  {level: 5, title: 'Skyline Captain'},
  {level: 7, title: 'Wing Commander'},
  {level: 10, title: 'Vanguard Ace'},
  {level: 14, title: 'Skyline Legend'},
];

export type MissionCategory =
  | 'Cargo'
  | 'Checkpoint'
  | 'Precision Landing'
  | 'VIP Charter'
  | 'Time Trial'
  | 'Obstacle Challenge';

export interface MissionEntry {
  index: number;
  title: string;
  category: MissionCategory;
  typeLabel: string;
  difficulty: 'Standard' | 'Advanced' | 'Expert';
  route: string;
  startPad: string;
  timeLimitSec: number;
  parSec: number;
  credits: number;
  xp: number;
  storm?: boolean;
  tips: string;
  recommendedCraft: string;
}

export const MISSIONS_LIST: MissionEntry[] = [
  {
    index: 1,
    title: 'Harbor Express',
    category: 'Cargo',
    typeLabel: 'Cargo Delivery',
    difficulty: 'Standard',
    route: 'South Port → Downtown Core',
    startPad: 'Skyline Hangar',
    timeLimitSec: 150,
    parSec: 75,
    credits: 1200,
    xp: 260,
    recommendedCraft: 'AERO-X1 Vanguard',
    tips: 'Dive south to Harbor Cargo Depot ([115, 10, 340]), hover low or touch down to load, then climb early while heading NW toward Meridian Tower Spire (138m altitude) so you arrive level with the roof pad.',
  },
  {
    index: 2,
    title: 'Skyline Slalom',
    category: 'Checkpoint',
    typeLabel: 'Checkpoint (8 Gates)',
    difficulty: 'Standard',
    route: 'Downtown & Azure Coast',
    startPad: 'Skyline Hangar',
    timeLimitSec: 140,
    parSec: 68,
    credits: 1400,
    xp: 300,
    recommendedCraft: 'STRATOS-7 Eclipse',
    tips: 'Smooth sweeping turns beat raw boost. Ease throttle entering Financial Canyon (Gates 4–5) and dive cleanly through Central Plaza (Gate 6) before boosting down Coastal Highway.',
  },
  {
    index: 3,
    title: 'Apex Touchdown',
    category: 'Precision Landing',
    typeLabel: 'Precision Landing (3 Pads)',
    difficulty: 'Advanced',
    route: 'Downtown Rooftop Circuit',
    startPad: 'Skyline Hangar',
    timeLimitSec: 185,
    parSec: 95,
    credits: 1750,
    xp: 360,
    recommendedCraft: 'AERO-X1 / TITAN-4',
    tips: 'Hit Solstice Marina Pier first (6m), immediately climb steeply NW to Meridian Spire (138m), then short hop NW to Aegis Sky-Deck (102m). Engage Landing Assist early on rooftops.',
  },
  {
    index: 4,
    title: 'Executive Charter',
    category: 'VIP Charter',
    typeLabel: 'VIP Transport',
    difficulty: 'Advanced',
    route: 'Pacifica Airport → Emerald Key',
    startPad: 'Skyline Hangar',
    timeLimitSec: 210,
    parSec: 115,
    credits: 2250,
    xp: 440,
    recommendedCraft: 'TITAN-4 Valkyrie',
    tips: 'Keep maneuvers gentle (< 3G) to preserve 100% Cabin Comfort bonus. TITAN-4 Valkyrie or AERO-X1 shine here. Cruise smoothly over Bay Bridge before descending gently onto Emerald Key.',
  },
  {
    index: 5,
    title: 'Coastal Velocity Run',
    category: 'Time Trial',
    typeLabel: 'Time Trial (10 Gates)',
    difficulty: 'Expert',
    route: 'Full Metropolis Circuit',
    startPad: 'Skyline Hangar',
    timeLimitSec: 145,
    parSec: 78,
    credits: 2600,
    xp: 520,
    recommendedCraft: 'KESTREL-V8 / UDAMREE 1X',
    tips: 'Save Boost for the Marina sprint (Gate 2), Runway Low Pass (Gate 6), and Harbor-to-Finish straight (Gates 8–10). Upgraded STRATOS-7, KESTREL-V8, or UDAMREE 1X crush the 78s par.',
  },
  {
    index: 6,
    title: 'Bay Bridge & Turbine Gauntlet',
    category: 'Obstacle Challenge',
    typeLabel: 'Obstacle (12 Gates)',
    difficulty: 'Standard',
    route: 'Bay Bridge → Emerald Key → Wind Farm',
    startPad: 'Skyline Hangar',
    timeLimitSec: 165,
    parSec: 78,
    credits: 2200,
    xp: 460,
    recommendedCraft: 'STRATOS-7 Eclipse',
    tips: 'Watch the low_bar at Gate 2 & high_bar under Bay Bridge (Gate 3). Keep wings level threading Wind Farm Rotor Alley (Gates 9–10) to hold your 5× Streak.',
  },
  {
    index: 7,
    title: 'Helios Sky-Canyon Slalom',
    category: 'Obstacle Challenge',
    typeLabel: 'Obstacle (14 Gates)',
    difficulty: 'Advanced',
    route: 'Downtown → Helios Tech Peninsula',
    startPad: 'Skyline Hangar',
    timeLimitSec: 185,
    parSec: 90,
    credits: 2800,
    xp: 560,
    recommendedCraft: 'KESTREL-V8 Razor',
    tips: 'Steep vertical climbs between Gate 1 (72m) → Meridian Pass (138m) and Gate 8 (126m) → Helios Citadel Apex (178m). Pre-climb before each gate so you never clip upper hazard bars.',
  },
  {
    index: 8,
    title: 'Aurelia Grand Obstacle Marathon',
    category: 'Obstacle Challenge',
    typeLabel: 'Obstacle (16 Gates)',
    difficulty: 'Expert',
    route: 'Full Aurelia Coastal Region',
    startPad: 'Skyline Hangar',
    timeLimitSec: 250,
    parSec: 128,
    credits: 3800,
    xp: 780,
    recommendedCraft: 'SOLARIS-ZERO Apex',
    tips: 'Endurance sprint across 6 districts. Use Boost on long ocean legs (Emerald Key → Lighthouse, Runway → Wind Farm) and let boost regenerate during technical turns over Sierra Ridge.',
  },
  {
    index: 9,
    title: 'Frontier Recon Gauntlet',
    category: 'Obstacle Challenge',
    typeLabel: 'Obstacle (14 Gates)',
    difficulty: 'Expert',
    route: 'Carrier → Red-Rock Dam → Alpine Radar',
    startPad: 'Skyline Hangar',
    timeLimitSec: 280,
    parSec: 148,
    credits: 4400,
    xp: 920,
    recommendedCraft: 'SOLARIS-ZERO / SPECTRE-X9',
    tips: 'Long 4.8 km run! Drop low over USS Vanguard (Gate 4), then start climbing early after Gate 9 (Red-Rock Dam, 114m) toward Snow-Peak Summit (206m finish).',
  },
  {
    index: 10,
    title: 'Stormfront Oil Rig Evac',
    category: 'Cargo',
    typeLabel: 'Thunderstorm Cargo',
    difficulty: 'Advanced',
    route: 'Titan Oil Rig → USS Vanguard Carrier',
    startPad: 'Skyline Hangar',
    timeLimitSec: 230,
    parSec: 122,
    credits: 3200,
    xp: 640,
    storm: true,
    recommendedCraft: 'TITAN-4 / SPECTRE-X9',
    tips: 'Heavy rain increases air drag & boost drain. Fly high-efficiency cruise SE ([1880, 26, 1460]), use Landing Assist against storm crosswinds on the oil rig deck, then vector NW to CVN-09.',
  },
  {
    index: 11,
    title: 'Aurelia Palms & Boardwalk Express',
    category: 'Checkpoint',
    typeLabel: 'Sightseeing (9 Gates)',
    difficulty: 'Standard',
    route: 'Aurelia Palms → Boardwalk → Jetski GP',
    startPad: 'Skyline Hangar',
    timeLimitSec: 145,
    parSec: 72,
    credits: 1850,
    xp: 390,
    recommendedCraft: 'STRATOS-7 / AERO-X1',
    tips: 'Fun low-altitude circuit (30–62m) over suburban pools, coaster, Sky Wheel, and Jetski GP lagoon. Stay agile and avoid dipping below roof heights in Aurelia Palms.',
  },
  {
    index: 12,
    title: 'Naval Deck & Frontier Hop',
    category: 'Precision Landing',
    typeLabel: 'Precision Landing (3 Pads)',
    difficulty: 'Advanced',
    route: 'Carrier → Oil Rig → Palm Cape',
    startPad: 'Skyline Hangar',
    timeLimitSec: 320,
    parSec: 175,
    credits: 3400,
    xp: 700,
    recommendedCraft: 'SOLARIS-ZERO Apex',
    tips: 'Three long ocean legs. Boost straight between pads, brake 250 m out, and line up cleanly with the carrier stern before tapping Landing Assist.',
  },
  {
    index: 13,
    title: 'Palm Cape Twilight Charter',
    category: 'VIP Charter',
    typeLabel: 'VIP Transport',
    difficulty: 'Standard',
    route: 'Emerald Key → Lighthouse → Palm Cape',
    startPad: 'Skyline Hangar',
    timeLimitSec: 250,
    parSec: 135,
    credits: 2950,
    xp: 580,
    recommendedCraft: 'TITAN-4 Valkyrie',
    tips: 'Golden-sunset luxury charter. Keep turns wide and graceful past North Point Lighthouse ([430, 74, -670]) and flare softly into Palm Cape Marina ([1720, 14, -1420]).',
  },
  {
    index: 14,
    title: 'Mojave Red-Rock Canyon Run',
    category: 'Obstacle Challenge',
    typeLabel: 'Obstacle (12 Gates)',
    difficulty: 'Expert',
    route: 'Red-Rock Hydro Dam → Mojave Mesa',
    startPad: 'Red-Rock Hydro Dam',
    timeLimitSec: 210,
    parSec: 112,
    credits: 4200,
    xp: 860,
    recommendedCraft: 'KESTREL-V8 / UDAMREE 1X',
    tips: 'High-speed desert slalom. Watch the quick altitude swing between Test Runway Low Pass (Gate 7, 72m) and North Mesa High Bar (Gate 9, 126m).',
  },
  {
    index: 15,
    title: 'Pacific 4.8km Storm Apex',
    category: 'Obstacle Challenge',
    typeLabel: 'Thunderstorm Obstacle (14 Gates)',
    difficulty: 'Expert',
    route: 'Palm Cape → Carrier → Titan Rig → Bay Bridge',
    startPad: 'Palm Cape Resort',
    timeLimitSec: 310,
    parSec: 162,
    credits: 5500,
    xp: 1150,
    storm: true,
    recommendedCraft: 'SPECTRE-X9 / SOLARIS-ZERO',
    tips: 'Biggest payout in Aurelia! Night thunderstorm across the whole ocean. Pace Boost carefully due to rain drag; line up early for the low Bay Bridge underpass (Gate 13, 30m).',
  },
  {
    index: 16,
    title: 'Sierra & Snow-Peak Mountain Gauntlet',
    category: 'Obstacle Challenge',
    typeLabel: 'Mountain Obstacle (14 Gates)',
    difficulty: 'Expert',
    route: 'Sierra Ridge → Snow-Peak → Hydro Dam',
    startPad: 'Sierra Ridge Overlook',
    timeLimitSec: 235,
    parSec: 124,
    credits: 4600,
    xp: 950,
    recommendedCraft: 'UDAMREE 1X / SOLARIS-ZERO',
    tips: 'Features the highest gate in the game: Twin-Peak Snow Pass (Gate 7 at 268m). Hold vertical lift + boost during the climb from Gates 3–7, then cut throttle to control your dive down to Red-Rock Dam.',
  },
  {
    index: 17,
    title: 'Obsidian Caldera Scramble',
    category: 'Obstacle Challenge',
    typeLabel: 'Volcano Obstacle (11 Gates)',
    difficulty: 'Expert',
    route: 'Obsidian Caldera → Titan Rig → Carrier → Azure Bay',
    startPad: 'Obsidian Caldera Lair',
    timeLimitSec: 215,
    parSec: 112,
    credits: 4800,
    xp: 980,
    recommendedCraft: 'UDAMREE 1X / SPECTRE-X9',
    tips: 'Punch full Boost straight North (0°) out of the illuminated volcano runway through Gate 1 (34m), skim the waves at Gate 2 (26m), and bank east toward Titan Rig. Unlocks the Obsidian Caldera Pioneer Plaque!',
  },
  {
    index: 18,
    title: 'USS Vanguard Carrier Qualification',
    category: 'Precision Landing',
    typeLabel: 'Naval Precision Landing',
    difficulty: 'Advanced',
    route: 'Skyline Hangar → CVN-09',
    startPad: 'Skyline Hangar',
    timeLimitSec: 165,
    parSec: 78,
    credits: 3100,
    xp: 650,
    recommendedCraft: 'SPECTRE-X9 / TITAN-4',
    tips: 'Follow all 5 glideslope rings to align dead-center with the carrier stern (heading 0°). Bleed speed after Gate 4 (48m), avoid the starboard island tower, and settle softly on deck. Unlocks the USS Vanguard Naval Aviator Plaque!',
  },
  {
    index: 19,
    title: 'Riviera & Palm Cape VIP Air-Shuttle',
    category: 'VIP Charter',
    typeLabel: 'VIP Transport',
    difficulty: 'Advanced',
    route: 'Emerald Key → Eastshore → Palm Cape',
    startPad: 'Skyline Hangar',
    timeLimitSec: 210,
    parSec: 112,
    credits: 3400,
    xp: 720,
    recommendedCraft: 'TITAN-4 Valkyrie',
    tips: 'Pick up VIPs at Emerald Key, stay under 3.2G across the 4 scenic Eastshore gates, and glide smoothly onto Palm Cape Resort Marina.',
  },
  {
    index: 20,
    title: 'Pacifica Runway & Skyline Apex',
    category: 'Obstacle Challenge',
    typeLabel: 'Obstacle (12 Gates)',
    difficulty: 'Advanced',
    route: 'Pacifica Airport → South Port → Downtown',
    startPad: 'Pacifica Intl Airport',
    timeLimitSec: 180,
    parSec: 94,
    credits: 3800,
    xp: 800,
    recommendedCraft: 'KESTREL-V8 / UDAMREE 1X',
    tips: 'Blast down Runway 1 past the parked widebodies, climb over Harbor Cargo gantry cranes (Gate 4, 64m), then weave through Meridian Canyon (Gates 7–9) to the waterfront finish.',
  },
  {
    index: 21,
    title: 'Solstice Safari & Cruise Port Charter',
    category: 'VIP Charter',
    typeLabel: 'VIP Island Tour',
    difficulty: 'Standard',
    route: 'Emerald Key → Ferry Channel → Safari Cay',
    startPad: 'Skyline Hangar',
    timeLimitSec: 215,
    parSec: 108,
    credits: 3350,
    xp: 700,
    recommendedCraft: 'TITAN-4 / AERO-X1',
    tips: 'Scenic daytime safari tour over the live ferry, Botanical Gardens, Golden Pineapple Maze, and docked MS Solstice Horizon cruise ship before landing at Solstice Safari Cay.',
  },
  {
    index: 22,
    title: 'Safari Cay & Eastshore Sunset Sprint',
    category: 'Obstacle Challenge',
    typeLabel: 'Obstacle (12 Gates)',
    difficulty: 'Advanced',
    route: 'Safari Cay → Ferry Channel → Eastshore → Bay Bridge',
    startPad: 'Solstice Safari Cay',
    timeLimitSec: 195,
    parSec: 104,
    credits: 4100,
    xp: 840,
    recommendedCraft: 'STRATOS-7 / UDAMREE 1X',
    tips: 'Watch the elevation climb over the cruise ship bow (Gate 2, 52m), drop low over the live ferry channel (Gate 6, 26m), and finish fast beneath the Bay Bridge span.',
  },
];

export const FREE_FLIGHT_MODES = [
  {
    name: 'Aurelia Free Flight',
    pad: 'Skyline Hangar Pad',
    atmosphere: 'Daylight · Full Metropolis',
    note: 'Open sandbox with Aero-Boost Rings, Stunt Chains, Live Radio Dispatches, and 17 Fast-Travel Pads.',
  },
  {
    name: 'Solstice Safari Cay',
    pad: 'Solstice Safari Cay',
    atmosphere: 'Daylight · Tropical Island Sanctuary',
    note: 'Launch straight into the eastern zoo island, pineapple maze, live ferry channel, and docked cruise liner.',
  },
  {
    name: 'Obsidian Caldera Lair',
    pad: 'Obsidian Caldera Lair',
    atmosphere: 'Sunset · Secret Volcano Foundry',
    note: 'Launch straight from the hollow volcanic runway in the SE ocean for dramatic canyon & offshore runs.',
  },
];

export interface LandingPadEntry {
  index: number;
  name: string;
  district: string;
  x: number;
  y: number;
  z: number;
}

export const LANDING_PADS: LandingPadEntry[] = [
  {index: 1, name: 'Skyline Hangar Pad', district: 'Waterfront Quarter', x: 120, y: 12.2, z: 10},
  {index: 2, name: 'Meridian Tower Spire', district: 'Downtown Core', x: -55, y: 138.2, z: -70},
  {index: 3, name: 'Solstice Marina Pier', district: 'Azure Bay', x: 235, y: 6.2, z: -165},
  {index: 4, name: 'Harbor Cargo Depot', district: 'South Port', x: 115, y: 10.2, z: 340},
  {index: 5, name: 'Pacifica Intl Airport', district: 'West Airfield', x: -310, y: 4.2, z: 260},
  {index: 6, name: 'Aegis Sky-Deck', district: 'North Financial', x: -140, y: 102.2, z: -210},
  {index: 7, name: 'Emerald Key Resort', district: 'East Bay Island', x: 665, y: 16.2, z: -55},
  {index: 8, name: 'Helios Citadel Spire', district: 'North Tech Peninsula', x: -190, y: 152.2, z: -620},
  {index: 9, name: 'Sierra Ridge Overlook', district: 'West Highlands', x: -715, y: 78.2, z: -95},
  {index: 10, name: 'USS Vanguard Carrier', district: 'East Ocean Fleet', x: 1280, y: 18.2, z: 260},
  {index: 11, name: 'Red-Rock Hydro Dam', district: 'Southwest Canyon', x: -1180, y: 72.2, z: 920},
  {index: 12, name: 'Snow-Peak Radar Base', district: 'North Alpine Crest', x: -880, y: 178.2, z: -1240},
  {index: 13, name: 'Titan Offshore Oil Rig', district: 'Southeast Deep Sea', x: 1880, y: 26.2, z: 1460},
  {index: 14, name: 'Palm Cape Resort', district: 'Northeast Peninsula', x: 1720, y: 14.2, z: -1420},
  {index: 15, name: 'Mojave Proving Grounds', district: 'Far-West Test Mesa', x: -1920, y: 56.2, z: -260},
  {index: 16, name: 'Obsidian Caldera Lair', district: 'Southeast Volcano Island', x: 1060, y: 24.2, z: 1456},
  {index: 17, name: 'Solstice Safari Cay', district: 'East Safari & Cruise Port', x: 1755, y: 6.6, z: -22},
];

export interface DiscoveryEntry {
  id: string;
  title: string;
  category: 'Easter Egg' | 'Stunt Spot' | 'Landmark';
  district: string;
  credits: number;
  xp: number;
  hint: string;
  coordsLabel: string;
  x?: number;
  z?: number;
}

export const DISCOVERIES: DiscoveryEntry[] = [
  {
    id: 'eric_dakota',
    title: "Eric's Hellcat Dakota & Horse",
    category: 'Easter Egg',
    district: 'Aurelia Palms Suburbs',
    credits: 1250,
    xp: 220,
    hint: "Scout Franklin's driveway south of Downtown for a stallion, 5 dogfood cases, and a red sleeper pickup.",
    coordsLabel: '[-48, 8, 575]',
    x: -48,
    z: 575,
  },
  {
    id: 'aurelia_uap',
    title: 'Aurelia UAP / Roaming UFO',
    category: 'Easter Egg',
    district: 'Upper Coastal Airspace',
    credits: 2000,
    xp: 380,
    hint: 'Watch the high skies above Azure Bay and the Frontier for a glowing cyan tractor beam (also triggers alien radio hijack!).',
    coordsLabel: 'Dynamic roaming target (~180m alt)',
  },
  {
    id: 'castaway_sos',
    title: 'Castaway SOS Island',
    category: 'Easter Egg',
    district: 'Southeast Open Ocean',
    credits: 1500,
    xp: 280,
    hint: 'Search SE of the USS Vanguard Carrier for a lonely palm sandbar, driftwood SOS, and campfire.',
    coordsLabel: '[1420, 10, 940]',
    x: 1420,
    z: 940,
  },
  {
    id: 'sierra_bigfoot',
    title: 'Waving Sierra Bigfoot',
    category: 'Easter Egg',
    district: 'Sierra Ridge Highlands',
    credits: 1500,
    xp: 280,
    hint: 'Fly low along the wooded eastern slope of Sierra Ridge Observatory.',
    coordsLabel: '[-635, 78, -142]',
    x: -635,
    z: -142,
  },
  {
    id: 'bay_nessie',
    title: 'Aurelia Bay Sea Serpent (Nessie)',
    category: 'Easter Egg',
    district: 'North Point Deep Water',
    credits: 1500,
    xp: 280,
    hint: 'Skim the waters NE of North Point Lighthouse to catch three green humps surfacing.',
    coordsLabel: '[440, 8, -860]',
    x: 440,
    z: -860,
  },
  {
    id: 'rubber_duckie',
    title: 'Giant Harbor Rubber Duckie',
    category: 'Easter Egg',
    district: 'Solstice Marina Basin',
    credits: 1000,
    xp: 180,
    hint: 'Look for an oversized bobbing yellow surprise floating just south of Solstice Marina.',
    coordsLabel: '[278, 12, -110]',
    x: 278,
    z: -110,
  },
  {
    id: 'golden_monolith',
    title: 'Golden Alpine Monolith',
    category: 'Easter Egg',
    district: 'Snow-Peak Radar Crest',
    credits: 1750,
    xp: 320,
    hint: 'Ascend to the icy northern alpine summit near the giant radar domes.',
    coordsLabel: '[-842, 186, -1198]',
    x: -842,
    z: -1198,
  },
  {
    id: 'obsidian_caldera',
    title: 'Obsidian Caldera Secret Lair',
    category: 'Easter Egg',
    district: 'Southeast Volcano Island',
    credits: 1800,
    xp: 340,
    hint: 'Fly inside the hollow SE volcano and hover beside the glowing Arc-Fusion reactor core in the east wing.',
    coordsLabel: '[1114, 36, 1393]',
    x: 1114,
    z: 1393,
  },
  {
    id: 'ocean_arch',
    title: 'Natural Ocean Sea Arch',
    category: 'Stunt Spot',
    district: 'Northeast Sea Stacks',
    credits: 1600,
    xp: 300,
    hint: 'Head NE beyond North Point Lighthouse and thread cleanly through the carved stone ocean arch.',
    coordsLabel: '[980, 24, -1060]',
    x: 980,
    z: -1060,
  },
  {
    id: 'bay_bridge_span',
    title: 'Suspension Bay Bridge Span',
    category: 'Stunt Spot',
    district: 'Azure Bay Crossing',
    credits: 1100,
    xp: 210,
    hint: 'Dive low and fly cleanly underneath the twin suspension towers connecting Downtown to Emerald Key.',
    coordsLabel: '[365, 22, -310]',
    x: 365,
    z: -310,
  },
  {
    id: 'grand_stadium',
    title: 'Aurelia Grand Stadium',
    category: 'Landmark',
    district: 'Midtown Sports Quarter',
    credits: 900,
    xp: 180,
    hint: "Fly over the glowing open-air coastal arena NW of Downtown (don't land on the pitch!).",
    coordsLabel: '[-455, 42, -370]',
    x: -455,
    z: -370,
  },
  {
    id: 'helios_solar',
    title: 'Helios Solar Concentrator',
    category: 'Landmark',
    district: 'West Energy Basin',
    credits: 900,
    xp: 180,
    hint: 'Spot the dazzling solar receiver surrounded by 96 concentric heliostat mirrors west of the city.',
    coordsLabel: '[-530, 52, 175]',
    x: -530,
    z: 175,
  },
  {
    id: 'uss_vanguard',
    title: 'USS Vanguard Aircraft Carrier',
    category: 'Landmark',
    district: 'East Ocean Fleet',
    credits: 1200,
    xp: 240,
    hint: 'Venture 1.3 km east across the open ocean to buzz the nuclear naval flagship CVN-09.',
    coordsLabel: '[1280, 32, 260]',
    x: 1280,
    z: 260,
  },
  {
    id: 'safari_cay',
    title: 'Solstice Safari Cay & Cruise Market',
    category: 'Landmark',
    district: 'East Safari & Cruise Port',
    credits: 1500,
    xp: 300,
    hint: 'Cross Eastshore Island and follow the live ferry east to the tropical zoo, pineapple maze, and cruise market pier.',
    coordsLabel: '[1835, 34, 45]',
    x: 1835,
    z: 45,
  },
];

export const FM_STATIONS = [
  {freq: '104.5', name: 'Vice Pulse', genre: 'Synth-Pop & Nu-Disco', accent: '#EC4899'},
  {freq: '98.2', name: 'Coastline Drift', genre: 'Golden-Hour Chillwave', accent: '#38BDF8'},
  {freq: '91.7', name: 'Aurelia Noir', genre: 'Skyline Jazz & Neo-Soul', accent: '#A855F7'},
  {freq: '107.9', name: 'Iron Horizon', genre: 'Classic & Arena Rock', accent: '#EF4444'},
  {freq: '95.3', name: 'Metro Bass', genre: 'West Coast Hip-Hop', accent: '#F59E0B'},
  {freq: '101.1', name: 'Canyon Gold', genre: 'Country Rock', accent: '#D97706'},
  {freq: '106.7', name: 'Hyper Rave', genre: 'EDM / Trance', accent: '#F472B6'},
  {freq: '93.5', name: 'Sol Latino', genre: 'Latin / Reggaeton', accent: '#FB923C'},
  {freq: '99.5', name: 'Velvet Static', genre: 'Alternative Rock', accent: '#2DD4BF'},
  {freq: '88.5', name: 'Aurelia Opera', genre: 'Italian Opera', accent: '#FB7185'},
  {freq: '102.3', name: 'Bollywood Gold', genre: 'Hindi Instrumentals', accent: '#FBBF24'},
  {freq: '105.7', name: 'Seoul Spark', genre: 'K-Pop', accent: '#E879F9'},
  {freq: '96.9', name: 'Samurai Wind', genre: 'Japanese Drift', accent: '#FDA4AF'},
  {freq: '90.3', name: 'Jade Horizon', genre: 'Chinese Classical Fusion', accent: '#34D399'},
  {freq: '92.9', name: 'Paris Velvet', genre: 'French Nu-Disco (Full Track)', accent: '#818CF8'},
  {freq: '94.7', name: 'Roma Solare', genre: 'Italo-Disco (Full Track)', accent: '#FCD34D'},
  {freq: '100.3', name: 'Berlin Autobahn', genre: 'Melodic Techno (Full Track)', accent: '#22D3EE'},
  {freq: '103.1', name: 'Carpathia Beat', genre: 'Romanian Dance (Full Track)', accent: '#FB7185'},
  {freq: '89.9', name: 'Aurelia Talk', genre: 'Dale & Margo Drive-Time Stories', accent: '#10B981'},
];

export const TAC_SCANNER_CHANNELS = [
  {freq: '154.92 MHz', name: 'METRO TAC-1', agency: 'Police & Air-Patrol'},
  {freq: '128.45 MHz', name: 'COASTAL ATC', agency: 'Pacifica Tower & Naval Guard'},
  {freq: '162.18 MHz', name: 'SIERRA NET', agency: 'Alpine Radar, Dam & Harbor Patrol'},
];

export const COMMEMORATIVE_PLAQUES = [
  {title: 'Obsidian Caldera Pioneer', req: 'Complete Obsidian Caldera Scramble'},
  {title: 'USS Vanguard Naval Aviator', req: 'Pass Carrier Qualification on CVN-09'},
  {title: 'Aurelia Grand Explorer', req: 'Log all 14 Pilot’s Passport Discoveries'},
  {title: 'SPECTRE-X9 Black-Project Clearance', req: 'Assemble all 7 Daily Collector parts'},
  {title: 'Skyline Fleet Admiral', req: 'Own all 7 VTOL & Hyper-Jet aircraft'},
  {title: 'Supreme Commander of Aurelia', req: 'Clear all 22 Campaign Operations'},
];

export const PILOT_MEDALS = [
  {title: 'First Wings', req: 'Complete your first operation'},
  {title: 'Aurelia Service', req: 'Clear 5 operations'},
  {title: 'Skyline Ace Cross', req: 'Earn 5 S-Rank grades'},
  {title: 'Velvet Touchdown', req: '5 precision landings'},
  {title: 'Master Deck Aviator', req: '15 precision landings'},
  {title: 'Slipstream Striker', req: 'Clear 40 aerial gates'},
  {title: 'Gatekeeper Distinction', req: 'Clear 150 aerial gates'},
  {title: 'Pacific Navigator', req: 'Log 25 km total distance'},
  {title: 'Trans-Coastal Captain', req: 'Log 100 km total distance'},
  {title: 'Aerobatic Showstopper', req: 'Hit a ×4 stunt combo chain'},
  {title: 'Coastal Rescue Responder', req: 'Complete 3 live dispatches'},
  {title: 'Daily Duty Ribbon', req: 'Clear 1 Daily Flight Challenge'},
  {title: 'Iron Duty Commendation', req: 'Clear 3 Daily Flight Challenges'},
  {title: 'Squadron Collector', req: 'Own 4 aircraft in the Hangar'},
];

export const FAQ_ITEMS = [
  {
    q: 'How do I join Open Testing / download SKYLINE ZERO?',
    a: 'SKYLINE ZERO is approved for Google Play production and live in Open Testing! Tap the "Get it on Google Play" button on your Android device (Android 8.0 / API 26 or newer) to install and fly immediately.',
    tag: 'Download',
  },
  {
    q: 'Does SKYLINE ZERO require an internet connection or have ads?',
    a: 'No! SKYLINE ZERO is 100% offline with zero ads, zero tracking, and zero personal data collection. Every aircraft, 3D district, FM radio station, and sound effect runs directly on your device.',
    tag: 'Privacy & Offline',
  },
  {
    q: "Why can't my aircraft do 360° loops or barrel rolls?",
    a: 'Standard executive and racing VTOL craft feature stabilized horizon dampening for smooth urban flying. Full uncapped 6-DOF aerobatics (loops, barrel rolls, and inverted flight) are exclusive to the UDAMREE 1X (9,500 CR in Hangar) and the secret SPECTRE-X9 Phantom (7-Day Daily Collector Unlock).',
    tag: 'Flight & Controls',
  },
  {
    q: 'How do I unlock the secret military aircraft (SPECTRE-X9 Phantom)?',
    a: 'Open Daily Rewards from the Main Menu across 7 separate days to collect classified components BLK-01 through BLK-07. On Day 7, the SPECTRE-X9 Phantom automatically assembles in your Hangar—free of charge—along with its exclusive VHF Police & ATC TAC-SCANNER.',
    tag: 'Unlocks',
  },
  {
    q: 'How do I improve frame rate or reduce phone heat/battery usage?',
    a: 'Open Settings → Graphics & Performance. Choose Cool Mode to cap frame rate for longer, cooler battery life, or Balanced Mode (default) with automatic adaptive resolution scaling. Lower Graphics Quality to Medium or Low on older devices for silky-smooth flight.',
    tag: 'Performance',
  },
  {
    q: 'Can I use a Bluetooth controller or tilt steering?',
    a: 'Yes! Pair any standard Bluetooth or USB gamepad (Xbox, PlayStation, Backbone, 8BitDo, etc.) and SKYLINE ZERO automatically maps sticks, throttle, lift, boost, camera, map, and aerobatics. You can also toggle Tilt Axis steering in Settings or the Flight HUD and tap Calibrate to zero your comfortable hold angle.',
    tag: 'Flight & Controls',
  },
  {
    q: 'Where do Drone Studio (Photo Mode) pictures get saved?',
    a: 'On Android 10+, photos captured in Drone Studio save directly to your device gallery in Pictures/SkylineZero—without requesting broad storage permissions or uploading anything online.',
    tag: 'Features',
  },
  {
    q: 'Why didn’t the Obsidian Caldera discovery unlock when I used the "Volcano Lair" Free Flight launch?',
    a: 'By design, spawning on the Caldera launch pad does not award the discovery automatically—lift off and fly into the East Wing cavern right beside the glowing Arc-Fusion reactor core to log your Pilot’s Passport stamp!',
    tag: 'Secrets',
  },
  {
    q: 'Why did a buzzer go off when I flew into Aurelia Grand Stadium?',
    a: 'Aurelia Grand Stadium’s pitch is restricted airspace during live play! Descending slowly below 46 m inside the stadium bowl triggers the PA warning ("Please do not interfere.") and lifts your craft back out.',
    tag: 'Secrets',
  },
  {
    q: 'How do I reset my save data or report a bug during Open Testing?',
    a: 'You can wipe local progress anytime via Pilot Profile → Reset Game Data. To report bugs, suggest features, or share Open Testing feedback, email Hemlani Digital directly at lucas.hemlani@gmail.com.',
    tag: 'Support',
  },
];
