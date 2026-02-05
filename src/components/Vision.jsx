import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Vote, Users, Scale, Landmark } from 'lucide-react';
import VisionCard from './VisionCard';

const pillars = [
  { icon: Vote, titleKey: 'digital_title', descKey: 'digital_desc' },
  { icon: Users, titleKey: 'youth_title', descKey: 'youth_desc' },
  { icon: Scale, titleKey: 'economic_title', descKey: 'economic_desc' },
  { icon: Landmark, titleKey: 'governance_title', descKey: 'governance_desc' },
];

export default function Vision() {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language === 'bn';

  return (
    <section id="vision" className="relative bg-soft-green py-16 sm:py-20 md:py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          {/* Gold ornamental line */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-px bg-gradient-to-r from-transparent via-gold-accent/50 to-transparent mx-auto mb-6"
          />

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-charcoal tracking-tight ${isBn ? 'font-bangla-display' : 'font-display uppercase'}`}
          >
            {t('vision.title')}
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 sm:h-1.5 bg-gradient-to-r from-revolution-red via-revolution-red to-revolution-red/30 rounded-full mx-auto mt-3 sm:mt-4"
          />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {pillars.map((pillar, i) => (
            <VisionCard
              key={pillar.titleKey}
              icon={pillar.icon}
              title={t(`vision.${pillar.titleKey}`)}
              description={t(`vision.${pillar.descKey}`)}
              index={i}
            />
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
