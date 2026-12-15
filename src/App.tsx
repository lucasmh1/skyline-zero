import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  Download,
  ExternalLink,
  Mail,
  Menu,
  ShieldCheck,
  X,
} from 'lucide-react';
import {SITE_META} from './data/skylineData';
import {AircraftPage} from './pages/AircraftPage';
import {FaqPage} from './pages/FaqPage';
import {HomePage} from './pages/HomePage';
import {HowToPage} from './pages/HowToPage';
import {WalkthroughsPage} from './pages/WalkthroughsPage';
import {WorldAtlasPage} from './pages/WorldAtlasPage';

export type RouteId = 'home' | 'aircraft' | 'how-to' | 'walkthroughs' | 'world' | 'faq' | 'terms';

const NAV_LINKS: {id: RouteId; label: string}[] = [
  {id: 'home', label: 'Home'},
  {id: 'aircraft', label: 'Aircraft'},
  {id: 'how-to', label: 'Flight School'},
  {id: 'walkthroughs', label: 'Walkthroughs'},
  {id: 'world', label: 'World Atlas'},
  {id: 'faq', label: 'FAQ'},
];

function parseHashRoute(): RouteId {
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  if (raw === 'aircraft') return 'aircraft';
  if (raw === 'how-to') return 'how-to';
  if (raw === 'walkthroughs') return 'walkthroughs';
  if (raw === 'world') return 'world';
  if (raw === 'faq') return 'faq';
  if (raw === 'terms') return 'terms';
  return 'home';
}

export default function App() {
  const [route, setRoute] = useState<RouteId>(() => parseHashRoute());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({top: 0, behavior: 'smooth'});
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (next: RouteId) => {
    const targetHash = next === 'home' ? '#/' : `#/${next}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
    setRoute(next);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col aero-bg-grid">
      {/* STICKY AEROSPACE GLASS NAVBAR */}
      <header className="sticky top-0 z-40 px-4 sm:px-6 pt-3">
        <div className="max-w-7xl mx-auto aero-panel rounded-2xl px-4 py-2.5 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-2.5 cursor-pointer group shrink-0"
          >
            <img
              src="./media/app-icon-512.png"
              alt="SKYLINE ZERO"
              className="w-8 h-8 rounded-lg border border-sky-300/35 shadow-[0_0_12px_rgba(56,189,248,0.3)]"
            />
            <div className="text-left">
              <div className="font-display text-sm sm:text-base font-bold tracking-[0.16em] text-white group-hover:text-sky-300 transition-colors leading-none">
                SKYLINE ZERO
              </div>
              <div className="text-[10px] font-mono-num text-emerald-300 leading-tight mt-0.5">
                OPEN TESTING · {SITE_META.version}
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const active = route === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-display font-bold tracking-wider cursor-pointer transition-all ${
                    active
                      ? 'aero-card-active text-white'
                      : 'text-slate-300 hover:text-white hover:bg-white/6'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Sticky Google Play CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={SITE_META.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[38px] px-3.5 sm:px-4 py-2 rounded-xl aero-btn-primary text-slate-950 font-display font-bold text-xs tracking-wider inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Google Play</span>
              <span className="sm:hidden">Play</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="md:hidden w-9 h-9 rounded-xl aero-btn-glass flex items-center justify-center text-white cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{opacity: 0, y: -8}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -6}}
              transition={{duration: 0.16}}
              className="md:hidden max-w-7xl mx-auto mt-2 aero-panel-strong rounded-2xl p-2 grid grid-cols-2 gap-1.5"
            >
              {NAV_LINKS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`min-h-[40px] px-3 py-2 rounded-xl text-xs font-display font-bold tracking-wider cursor-pointer ${
                    route === item.id
                      ? 'aero-card-active text-white'
                      : 'text-slate-300 hover:bg-white/6'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* MAIN PAGE CONTENT */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={route}
            initial={{opacity: 0, y: 8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -6}}
            transition={{duration: 0.18, ease: 'easeOut'}}
          >
            {route === 'home' && <HomePage onNavigate={navigate} />}
            {route === 'aircraft' && <AircraftPage />}
            {route === 'how-to' && <HowToPage />}
            {route === 'walkthroughs' && <WalkthroughsPage />}
            {route === 'world' && <WorldAtlasPage />}
            {route === 'faq' && <FaqPage onNavigate={navigate} />}
            {route === 'terms' && (
              <div className="max-w-3xl mx-auto aero-panel-strong rounded-3xl p-6 sm:p-10 space-y-6">
                <div className="space-y-1 border-b border-white/10 pb-4">
                  <div className="text-xs font-mono-num text-sky-400">
                    Effective Date: December 8, 2026 · {SITE_META.developer}
                  </div>
                  <h1 className="font-display text-3xl font-bold text-white">
                    Terms of Service — SKYLINE ZERO
                  </h1>
                </div>
                <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                  <p>
                    <strong className="text-white">1. Acceptance of Terms:</strong> By downloading, installing, or using the Android application SKYLINE ZERO (published by Hemlani Digital), you agree to be bound by these Terms of Service.
                  </p>
                  <p>
                    <strong className="text-white">2. License &amp; Permitted Use:</strong> Hemlani Digital grants you a limited, non-exclusive, non-transferable, revocable license to download and use SKYLINE ZERO on compatible Android devices for personal, non-commercial entertainment.
                  </p>
                  <p>
                    <strong className="text-white">3. Offline Gameplay &amp; Local Save Data:</strong> SKYLINE ZERO gameplay runs entirely offline and stores your progress locally on your device. Uninstalling the app, resetting data in-game, or clearing app storage may permanently delete local progress.
                  </p>
                  <p>
                    <strong className="text-white">4. Zero Ads &amp; Purchases:</strong> SKYLINE ZERO is currently provided without third-party advertisements or in-app purchases. Distribution and updates are subject to Google Play Terms of Service.
                  </p>
                  <p>
                    <strong className="text-white">5. Privacy:</strong> Your use of SKYLINE ZERO is governed by our Privacy Policy at{' '}
                    <a
                      href={SITE_META.privacyPolicyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky-300 underline"
                    >
                      {SITE_META.privacyPolicyUrl}
                    </a>
                    .
                  </p>
                  <p>
                    <strong className="text-white">6. Contact:</strong> Questions? Contact Hemlani Digital at{' '}
                    <a href={`mailto:${SITE_META.supportEmail}`} className="text-sky-300 underline">
                      {SITE_META.supportEmail}
                    </a>
                    .
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* LEGAL & COMMUNITY FOOTER */}
      <footer className="border-t border-white/10 bg-[#050811]/90 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img
              src="./media/app-icon-512.png"
              alt="SKYLINE ZERO"
              className="w-10 h-10 rounded-xl border border-white/15"
            />
            <div>
              <div className="font-display font-bold text-white text-sm tracking-wider">
                SKYLINE ZERO · {SITE_META.developer}
              </div>
              <div className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>100% Offline · Zero Ads · Zero Tracking · Android {SITE_META.version}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
            <a
              href={SITE_META.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-300 inline-flex items-center gap-1"
            >
              <span>Google Play</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={SITE_META.privacyPolicyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-300 inline-flex items-center gap-1"
            >
              <span>Privacy Policy</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <button
              type="button"
              onClick={() => navigate('terms')}
              className="hover:text-sky-300 cursor-pointer"
            >
              Terms of Service
            </button>
            <a
              href={`mailto:${SITE_META.supportEmail}`}
              className="hover:text-sky-300 inline-flex items-center gap-1"
            >
              <Mail className="w-3 h-3" />
              <span>{SITE_META.supportEmail}</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
