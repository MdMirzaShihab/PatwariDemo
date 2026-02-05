import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useScrollPosition } from '../hooks/useScrollPosition';
import LanguageToggle from './LanguageToggle';
import ncpLogo from '../assets/images/NCPlogo.png';

const navLinks = ['about', 'journey', 'gallery', 'campaign', 'quotes'];

export default function Navbar() {
  const { t } = useTranslation();
  const scrollY = useScrollPosition();
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = scrollY > 50;

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-deep-green/90 backdrop-blur-xl shadow-lg shadow-black/10'
            : 'bg-transparent'
        }`}
      >
        {/* Bottom border glow when scrolled */}
        {scrolled && (
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-green/15 to-transparent" />
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14 sm:h-16 lg:h-20">
          {/* Logo + Name */}
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2 sm:gap-3 group">
            <div className="relative">
              <img src={ncpLogo} alt="NCP" className="h-7 sm:h-8 lg:h-10 w-7 sm:w-8 lg:w-10 object-contain relative z-10" />
              <div className="absolute inset-0 bg-neon-green/10 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <span className="font-display text-white text-xs sm:text-sm lg:text-base font-bold tracking-wide uppercase group-hover:text-neon-green transition-colors duration-300">
              Nasiruddin Patwary
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className="text-white/60 hover:text-white text-sm font-display font-medium tracking-wider uppercase transition-all duration-300 relative group"
              >
                {t(`nav.${link}`)}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-neon-green to-primary group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <div className="hidden lg:block">
              <LanguageToggle />
            </div>
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden text-white/70 hover:text-neon-green p-1 transition-colors"
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/70 z-50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-64 sm:w-72 bg-deep-green z-50 p-5 sm:p-6 flex flex-col overflow-hidden"
            >
              {/* Grid background in drawer */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                  backgroundImage: 'linear-gradient(rgba(0,255,136,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,1) 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }}
              />

              <button
                onClick={() => setMobileOpen(false)}
                className="self-end text-white/50 hover:text-neon-green p-1 mb-8 transition-colors relative z-10"
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
              <div className="flex flex-col gap-5 sm:gap-6 relative z-10">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link}
                    initial={{ x: 40, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.08 }}
                    onClick={() => scrollTo(link)}
                    className="text-white/70 hover:text-neon-green text-base sm:text-lg font-display font-bold text-left transition-all duration-300 flex items-center gap-3 uppercase tracking-wide"
                  >
                    <span className="w-4 h-px bg-neon-green/30" />
                    {t(`nav.${link}`)}
                  </motion.button>
                ))}
              </div>
              <div className="mt-auto relative z-10">
                <LanguageToggle />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
