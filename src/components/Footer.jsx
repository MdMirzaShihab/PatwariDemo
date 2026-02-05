import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Youtube, Instagram } from 'lucide-react';
import LanguageToggle from './LanguageToggle';
import ncpLogo from '../assets/images/NCPlogo.png';

const navLinks = ['about', 'journey', 'gallery', 'campaign', 'quotes'];
const socialLinks = [
  { icon: Facebook, label: 'Facebook' },
  { icon: Twitter, label: 'Twitter' },
  { icon: Youtube, label: 'YouTube' },
  { icon: Instagram, label: 'Instagram' },
];

export default function Footer() {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language === 'bn';

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-deep-green overflow-hidden">
      {/* Top gold accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-accent/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 md:py-14 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 items-start">
          {/* Left: Branding */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center md:items-start gap-4"
          >
            <img src={ncpLogo} alt="NCP" className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain" />
            <div className={isBn ? 'font-bangla' : ''}>
              <h3 className="font-display text-white font-bold text-lg sm:text-xl md:text-2xl tracking-wide uppercase">
                Nasiruddin Patwary
              </h3>
              <p className="text-white/40 text-xs sm:text-sm mt-1 font-medium">{t('footer.party')}</p>
            </div>
          </motion.div>

          {/* Center: Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col items-center gap-2 sm:gap-3"
          >
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className={`text-white/50 hover:text-white text-xs sm:text-sm transition-colors duration-300 uppercase tracking-wider ${isBn ? 'font-bangla' : 'font-display'}`}
              >
                {t(`nav.${link}`)}
              </button>
            ))}
          </motion.div>

          {/* Right: Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center md:items-end gap-5"
          >
            <div className="flex gap-4 sm:gap-5">
              {socialLinks.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  className="text-white/40 hover:text-revolution-red transition-colors duration-300"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5 sm:w-[22px] sm:h-[22px]" strokeWidth={1.5} />
                </a>
              ))}
            </div>
            <LanguageToggle compact />
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.06] mt-8 sm:mt-10 pt-4 sm:pt-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className={`text-white/30 text-[10px] sm:text-xs text-center sm:text-left ${isBn ? 'font-bangla' : ''}`}>
            {t('footer.copyright')}
          </p>
          <p className={`text-white/20 text-[10px] sm:text-xs ${isBn ? 'font-bangla' : ''}`}>
            {t('footer.built_with')}
          </p>
        </div>
      </div>
    </footer>
  );
}
