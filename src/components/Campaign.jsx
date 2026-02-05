import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Scroll,
  Scale,
  Vote,
  Users,
  Gavel,
  Search,
  Shield,
  Heart,
  Globe,
  X,
  Facebook,
  Twitter,
  Share2,
  Send,
} from 'lucide-react';
import CountdownTimer from './CountdownTimer';
import PromiseCard from './PromiseCard';
import VolunteerModal from './VolunteerModal';

const promises = [
  { icon: Scroll, key: 'promise_1' },
  { icon: Scale, key: 'promise_2' },
  { icon: Vote, key: 'promise_3' },
  { icon: Users, key: 'promise_4' },
  { icon: Gavel, key: 'promise_5' },
  { icon: Search, key: 'promise_6' },
  { icon: Shield, key: 'promise_7' },
  { icon: Heart, key: 'promise_8' },
  { icon: Globe, key: 'promise_9' },
];

export default function Campaign() {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language === 'bn';
  const [volunteerOpen, setVolunteerOpen] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: 'Vote NCP - Dhaka-18',
      text: t('campaign.share_text'),
      url: 'https://jatiyonagrikparty.com',
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      window.open(
        `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareData.text)}&url=${encodeURIComponent(shareData.url)}`,
        '_blank'
      );
    }
  };

  return (
    <section
      id="campaign"
      className="relative bg-gradient-to-br from-charcoal via-[#0a1f1a] to-[#061510] py-20 sm:py-28 lg:py-36 overflow-hidden noise-overlay"
    >
      {/* Dramatic diagonal stripes background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -left-1/4 top-0 w-[150%] h-full opacity-[0.03]"
          style={{
            background:
              'repeating-linear-gradient(45deg, transparent, transparent 60px, rgba(244, 42, 65, 0.5) 60px, rgba(244, 42, 65, 0.5) 62px)',
          }}
        />
      </div>

      {/* Radial glow accents */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-revolution-red/5 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-gold-accent/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16 sm:mb-20">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="h-0.5 bg-gradient-to-r from-transparent via-gold-accent to-transparent mx-auto mb-8"
          />

          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-block text-gold-accent font-display uppercase tracking-[0.3em] text-xs sm:text-sm mb-4"
          >
            {t('campaign.subtitle')}
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight ${isBn ? 'font-bangla-display' : 'font-display uppercase'}`}
            style={{
              textShadow: '0 0 60px rgba(244, 42, 65, 0.3), 0 4px 30px rgba(0, 0, 0, 0.5)',
            }}
          >
            {t('campaign.title')}
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-1.5 w-40 sm:w-56 bg-gradient-to-r from-gold-accent via-revolution-red to-gold-accent mx-auto mt-6 rounded-full origin-center"
            style={{ boxShadow: '0 0 30px rgba(244, 42, 65, 0.5)' }}
          />
        </div>

        {/* Manifesto Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-20 sm:mb-28">
          {promises.map((promise, i) => (
            <PromiseCard
              key={promise.key}
              icon={promise.icon}
              title={t(`campaign.${promise.key}_title`)}
              description={t(`campaign.${promise.key}_desc`)}
              index={i}
            />
          ))}
        </div>

        {/* Call to Action Block */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Decorative top line */}
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-px h-10 bg-gradient-to-b from-transparent via-gold-accent/50 to-gold-accent" />

          <div
            className="relative rounded-2xl p-8 sm:p-12 lg:p-16 overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(244, 42, 65, 0.1) 0%, rgba(15, 23, 42, 0.9) 50%, rgba(245, 158, 11, 0.08) 100%)',
              border: '1px solid rgba(244, 42, 65, 0.2)',
              boxShadow: '0 0 80px rgba(244, 42, 65, 0.15), inset 0 0 60px rgba(0, 0, 0, 0.3)',
            }}
          >
            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-20 h-20 border-l-2 border-t-2 border-revolution-red/40" />
            <div className="absolute bottom-0 right-0 w-20 h-20 border-r-2 border-b-2 border-gold-accent/40" />

            {/* Animated ballot icon */}
            <motion.div
              animate={{ y: [0, -8, 0], rotate: [0, 2, -2, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute right-8 top-8 hidden lg:block"
            >
              <div className="relative">
                <Vote
                  className="w-24 h-24 text-gold-accent/20"
                  strokeWidth={1}
                />
                <motion.div
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 blur-xl bg-gold-accent/10 rounded-full"
                />
              </div>
            </motion.div>

            <div className="text-center max-w-3xl mx-auto">
              {/* Constituency Badge */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', delay: 0.2 }}
                className="inline-flex items-center gap-3 bg-revolution-red/20 border border-revolution-red/40 rounded-full px-6 py-2 mb-8"
              >
                <span className="w-2 h-2 rounded-full bg-revolution-red animate-pulse" />
                <span className={`text-revolution-red font-bold tracking-wider ${isBn ? 'font-bangla' : 'font-display uppercase'}`}>
                  {t('campaign.constituency')}
                </span>
              </motion.div>

              {/* CTA Title */}
              <h3
                className={`text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4 ${isBn ? 'font-bangla-display' : 'font-display uppercase'}`}
                style={{ textShadow: '0 0 40px rgba(255, 255, 255, 0.1)' }}
              >
                {t('campaign.cta_title')}
              </h3>

              <p className={`text-white/50 text-lg mb-10 ${isBn ? 'font-bangla' : ''}`}>
                {t('campaign.election_date')}
              </p>

              {/* Countdown Timer */}
              <CountdownTimer targetDate="2026-02-12T08:00:00" />

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
                {/* Vote Button */}
                <motion.a
                  href="https://jatiyonagrikparty.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className={`group relative inline-flex items-center gap-3 bg-gradient-to-r from-revolution-red to-dark-red text-white font-black px-10 py-4 text-lg tracking-widest uppercase cta-glow ${isBn ? 'font-bangla' : 'font-display'}`}
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 95% 100%, 5% 100%)',
                    boxShadow: '0 8px 40px rgba(244, 42, 65, 0.5)',
                  }}
                >
                  <Vote className="w-5 h-5" />
                  <span>{t('campaign.btn_vote')}</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                </motion.a>

                {/* Share Button */}
                <motion.button
                  onClick={handleShare}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className={`inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/20 text-white/80 hover:text-white font-bold px-6 py-4 rounded-lg transition-all duration-300 ${isBn ? 'font-bangla' : 'font-display uppercase tracking-wider'}`}
                >
                  <Share2 className="w-5 h-5" />
                  <span>{t('campaign.btn_share')}</span>
                </motion.button>

                {/* Volunteer Button */}
                <motion.button
                  onClick={() => setVolunteerOpen(true)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className={`inline-flex items-center gap-2 bg-gold-accent/10 hover:bg-gold-accent/20 border border-gold-accent/30 text-gold-accent font-bold px-6 py-4 rounded-lg transition-all duration-300 ${isBn ? 'font-bangla' : 'font-display uppercase tracking-wider'}`}
                >
                  <Users className="w-5 h-5" />
                  <span>{t('campaign.btn_volunteer')}</span>
                </motion.button>
              </div>

              {/* Social Links */}
              <div className="flex items-center justify-center gap-6 mt-10">
                {[
                  { icon: Facebook, url: 'https://facebook.com/jatiyonagrikparty' },
                  { icon: Twitter, url: 'https://twitter.com/ncpbd' },
                  { icon: Send, url: 'https://t.me/ncpbd' },
                ].map(({ icon: Icon, url }, i) => (
                  <motion.a
                    key={i}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2, y: -2 }}
                    className="text-white/30 hover:text-gold-accent transition-colors duration-300"
                  >
                    <Icon className="w-6 h-6" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Volunteer Modal */}
      <VolunteerModal isOpen={volunteerOpen} onClose={() => setVolunteerOpen(false)} />

      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
