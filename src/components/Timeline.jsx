import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useScroll, useTransform } from 'framer-motion';
import TimelineNode from './TimelineNode';

const milestones = [
  { year: '2020', titleKey: '2020_title', descKey: '2020_desc' },
  { year: 'Jul 2024', titleKey: '2024_july_title', descKey: '2024_july_desc' },
  { year: 'Sep 2024', titleKey: '2024_sept_title', descKey: '2024_sept_desc' },
  { year: 'Feb 2025', titleKey: '2025_title', descKey: '2025_desc' },
  { year: '2026', titleKey: '2026_title', descKey: '2026_desc' },
  { year: 'Future', titleKey: 'future_title', descKey: 'future_desc' },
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
    <section id="journey" className="relative bg-light-bg py-16 sm:py-20 md:py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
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
            {t('journey.title')}
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="h-1 sm:h-1.5 bg-gradient-to-r from-primary to-gold-accent/50 rounded-full mx-auto mt-3 sm:mt-4"
          />
        </div>

        {/* Timeline */}
        <div ref={containerRef} className="relative">
          {/* Static background line */}
          <div className="absolute left-0 lg:left-1/2 lg:-translate-x-1/2 top-0 bottom-0 w-px bg-primary/10" />
          {/* Animated fill line */}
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

      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
