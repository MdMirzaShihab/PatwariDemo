import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Calendar, Megaphone, Users, MapPin } from 'lucide-react';
import StatCard from './StatCard';
import aboutImg from '../assets/images/nasirRedScarf.png';

const stats = [
  { icon: Calendar, value: 5, suffix: '+', key: 'stat_years' },
  { icon: Megaphone, value: 100, suffix: '+', key: 'stat_events' },
  { icon: Users, value: 50, suffix: 'K+', key: 'stat_youth' },
  { icon: MapPin, value: 15, suffix: '+', key: 'stat_districts' },
];

export default function About() {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language === 'bn';

  return (
    <section id="about" className="relative bg-light-bg py-20 lg:py-28 overflow-hidden">
      {/* Left accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/20 to-transparent hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-12 lg:gap-16 items-center relative z-10">
        {/* Left: Bio text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:w-7/12"
        >
          <h2 className={`text-4xl font-bold text-charcoal mb-2 ${isBn ? 'font-bangla' : 'font-heading'}`}>
            {t('about.title')}
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="h-1 bg-gradient-to-r from-primary to-primary/30 rounded-full mb-8"
          />
          <p className={`text-dark-gray leading-relaxed mb-4 text-base lg:text-lg ${isBn ? 'font-bangla' : ''}`}>
            {t('about.bio_p1')}
          </p>
          <p className={`text-dark-gray leading-relaxed text-base lg:text-lg ${isBn ? 'font-bangla' : ''}`}>
            {t('about.bio_p2')}
          </p>
        </motion.div>

        {/* Right: Photo + Stats */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:w-5/12 flex flex-col items-center"
        >
          {/* Image with subtle shadow */}
          <div className="relative mb-8 group" style={{ perspective: '800px' }}>
            <motion.img
              src={aboutImg}
              alt="Nasiruddin Patwary"
              loading="lazy"
              whileHover={{ rotateY: -5, rotateX: 3, scale: 1.02 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="w-64 lg:w-80 h-auto object-contain rounded-lg shadow-lg relative z-10"
              style={{ transformStyle: 'preserve-3d' }}
            />
          </div>

          <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
            {stats.map((stat, i) => (
              <StatCard
                key={stat.key}
                icon={stat.icon}
                value={stat.value}
                suffix={stat.suffix}
                label={t(`about.${stat.key}`)}
                index={i}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom section divider */}
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
