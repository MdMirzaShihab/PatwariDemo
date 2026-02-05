import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, Vote } from 'lucide-react';
import StatCard from './StatCard';
import aboutImg from '../assets/images/nasirRedScarf.png';

const stats = [
  { icon: Calendar, value: 6, suffix: '+', key: 'stat_years' },
  { icon: MapPin, value: 64, suffix: '', key: 'stat_events' },
  { icon: Users, value: 100, suffix: 'K+', key: 'stat_youth' },
  { icon: Vote, value: 125, suffix: '', key: 'stat_districts' },
];

export default function About() {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language === 'bn';

  return (
    <section id="about" className="relative bg-light-bg py-16 sm:py-20 md:py-24 lg:py-32 overflow-hidden">
      {/* Left accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/20 to-transparent hidden lg:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row gap-10 sm:gap-14 lg:gap-20 items-center relative z-10">
        {/* Left: Bio text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="lg:w-7/12"
        >
          {/* Gold ornamental line */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-px bg-gradient-to-r from-gold-accent/60 to-transparent mb-6"
          />

          <h2 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-charcoal mb-2 tracking-tight ${isBn ? 'font-bangla-display' : 'font-display uppercase'}`}>
            {t('about.title')}
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="h-1 sm:h-1.5 bg-gradient-to-r from-primary to-primary/30 rounded-full mb-6 sm:mb-8"
          />
          <p className={`text-dark-gray leading-relaxed mb-5 text-base lg:text-lg font-medium ${isBn ? 'font-bangla' : ''}`}>
            {t('about.bio_p1')}
          </p>
          <p className={`text-dark-gray leading-relaxed text-base lg:text-lg font-medium ${isBn ? 'font-bangla' : ''}`}>
            {t('about.bio_p2')}
          </p>
        </motion.div>

        {/* Right: Photo + Stats */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:w-5/12 flex flex-col items-center"
        >
          {/* Image with warm glow + 3D tilt */}
          <div className="relative mb-10 group" style={{ perspective: '800px' }}>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[80%] h-[80%] rounded-full bg-primary/[0.06] blur-[60px] group-hover:bg-primary/[0.12] transition-all duration-700" />
            </div>

            <motion.img
              src={aboutImg}
              alt="Nasiruddin Patwary"
              loading="lazy"
              whileHover={{ rotateY: -5, rotateX: 3, scale: 1.02 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="w-56 sm:w-72 lg:w-96 h-auto object-contain rounded-xl shadow-xl relative z-10"
              style={{ transformStyle: 'preserve-3d' }}
            />

            {/* Ground shadow */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-[50%] h-4 bg-black/10 blur-lg rounded-full z-0" />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 w-full max-w-sm">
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

      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
