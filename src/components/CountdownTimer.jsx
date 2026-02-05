import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

function calculateTimeLeft(targetDate) {
  const difference = new Date(targetDate) - new Date();

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

function TimeUnit({ value, label, index }) {
  const [prevValue, setPrevValue] = useState(value);
  const [isFlipping, setIsFlipping] = useState(false);

  useEffect(() => {
    if (value !== prevValue) {
      setIsFlipping(true);
      const timer = setTimeout(() => {
        setPrevValue(value);
        setIsFlipping(false);
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [value, prevValue]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="flex flex-col items-center"
    >
      <div
        className="relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-lg flex items-center justify-center overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15) 0%, rgba(15, 23, 42, 0.8) 100%)',
          border: '1px solid rgba(245, 158, 11, 0.3)',
          boxShadow: '0 0 30px rgba(245, 158, 11, 0.2), inset 0 0 20px rgba(0, 0, 0, 0.3)',
        }}
      >
        {/* Animated background glow */}
        <motion.div
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-t from-gold-accent/10 to-transparent"
        />

        {/* Number */}
        <motion.span
          key={value}
          initial={{ y: isFlipping ? -20 : 0, opacity: isFlipping ? 0 : 1 }}
          animate={{ y: 0, opacity: 1 }}
          className="relative z-10 font-display text-3xl sm:text-4xl md:text-5xl font-black text-gold-accent"
          style={{
            textShadow: '0 0 30px rgba(245, 158, 11, 0.6), 0 2px 10px rgba(0, 0, 0, 0.3)',
          }}
        >
          {String(value).padStart(2, '0')}
        </motion.span>

        {/* Corner accents */}
        <div className="absolute top-1 left-1 w-2 h-2 border-l border-t border-gold-accent/40" />
        <div className="absolute bottom-1 right-1 w-2 h-2 border-r border-b border-gold-accent/40" />
      </div>

      <span className="mt-2 text-white/40 text-[10px] sm:text-xs uppercase tracking-widest font-display">
        {label}
      </span>
    </motion.div>
  );
}

export default function CountdownTimer({ targetDate }) {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language === 'bn';
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(targetDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const units = [
    { value: timeLeft.days, label: t('campaign.days') },
    { value: timeLeft.hours, label: t('campaign.hours') },
    { value: timeLeft.minutes, label: t('campaign.minutes') },
    { value: timeLeft.seconds, label: t('campaign.seconds') },
  ];

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
        {units.map((unit, i) => (
          <div key={i} className="flex items-center gap-2 sm:gap-3 md:gap-4">
            <TimeUnit value={unit.value} label={unit.label} index={i} />
            {i < units.length - 1 && (
              <motion.span
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-gold-accent/60 text-2xl sm:text-3xl font-bold mb-6"
              >
                :
              </motion.span>
            )}
          </div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className={`mt-6 text-white/40 text-sm tracking-wider ${isBn ? 'font-bangla' : 'font-display uppercase'}`}
      >
        {t('campaign.countdown_label')}
      </motion.p>
    </div>
  );
}
