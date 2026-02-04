import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Monitor, Users, Scale, Eye } from 'lucide-react';
import VisionCard from './VisionCard';

const pillars = [
  { icon: Monitor, titleKey: 'digital_title', descKey: 'digital_desc' },
  { icon: Users, titleKey: 'youth_title', descKey: 'youth_desc' },
  { icon: Scale, titleKey: 'economic_title', descKey: 'economic_desc' },
  { icon: Eye, titleKey: 'governance_title', descKey: 'governance_desc' },
];

export default function Vision() {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language === 'bn';

  return (
    <section id="vision" className="relative bg-soft-green py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`text-4xl font-bold text-charcoal ${isBn ? 'font-bangla' : 'font-heading'}`}
          >
            {t('vision.title')}
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 bg-gradient-to-r from-revolution-red via-revolution-red to-revolution-red/30 rounded-full mx-auto mt-4"
          />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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

      {/* Bottom section divider */}
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
