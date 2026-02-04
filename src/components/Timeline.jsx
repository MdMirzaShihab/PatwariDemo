import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useScroll, useTransform } from 'framer-motion';
import TimelineNode from './TimelineNode';

const milestones = [
  { year: '2018', titleKey: '2018_title', descKey: '2018_desc' },
  { year: '2019', titleKey: '2019_title', descKey: '2019_desc' },
  { year: '2021', titleKey: '2021_title', descKey: '2021_desc' },
  { year: '2022', titleKey: '2022_title', descKey: '2022_desc' },
  { year: '2023', titleKey: '2023_title', descKey: '2023_desc' },
  { year: '2024', titleKey: '2024_title', descKey: '2024_desc' },
];

export default function Timeline() {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language === 'bn';
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 0.8], ['0%', '100%']);

  return (
    <section id="journey" className="relative bg-light-bg py-20 lg:py-28 overflow-hidden">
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
            {t('journey.title')}
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="h-1 bg-gradient-to-r from-primary to-gold-accent/50 rounded-full mx-auto mt-4"
          />
        </div>

        {/* Timeline */}
        <div ref={containerRef} className="relative">
          {/* Static background line */}
          <div className="absolute left-0 lg:left-1/2 lg:-translate-x-1/2 top-0 bottom-0 w-px bg-primary/10" />
          {/* Animated fill line with energy glow */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-0 lg:left-1/2 lg:-translate-x-1/2 top-0 w-px bg-gradient-to-b from-primary via-primary/80 to-primary/40"
          />

          {milestones.map((m, i) => (
            <TimelineNode
              key={m.year}
              year={m.year}
              title={t(`journey.${m.titleKey}`)}
              description={t(`journey.${m.descKey}`)}
              index={i}
              isLeft={i % 2 === 0}
            />
          ))}
        </div>
      </div>

      {/* Bottom section divider */}
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
