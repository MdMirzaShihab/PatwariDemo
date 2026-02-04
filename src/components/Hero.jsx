import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { ChevronDown, Facebook, Twitter, Youtube } from 'lucide-react';
import FloatingShapes from './FloatingShapes';
import heroImg from '../assets/images/nasirFirstRaised.png';

export default function Hero() {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language === 'bn';
  const heading = t('hero.heading');
  const words = heading.split(' ');

  // Mouse-tracking 3D parallax
  const containerRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-400, 400], [4, -4]), {
    stiffness: 80,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(mouseX, [-400, 400], [-4, 4]), {
    stiffness: 80,
    damping: 30,
  });

  // Background glow parallax — moves opposite to figure for depth
  const glowX = useSpring(useTransform(mouseX, [-400, 400], [15, -15]), {
    stiffness: 40,
    damping: 30,
  });
  const glowY = useSpring(useTransform(mouseY, [-400, 400], [15, -15]), {
    stiffness: 40,
    damping: 30,
  });

  const handleMouseMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - (rect.left + rect.width / 2));
    mouseY.set(e.clientY - (rect.top + rect.height / 2));
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-charcoal via-[#0a2a22] to-deep-green noise-overlay"
    >
      <FloatingShapes />

      {/* Radial "sunrise" glow behind the figure — political hope motif */}
      <motion.div
        style={{ x: glowX, y: glowY }}
        className="absolute right-[5%] lg:right-[12%] top-1/2 -translate-y-1/2 pointer-events-none z-[1]"
      >
        <div
          className="w-[400px] h-[400px] sm:w-[500px] sm:h-[500px] lg:w-[700px] lg:h-[700px]"
          style={{
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(0,106,78,0.18) 0%, rgba(245,158,11,0.06) 35%, rgba(0,76,63,0.04) 55%, transparent 70%)',
          }}
        />
      </motion.div>

      {/* Subtle radial rays — very faint light streaks behind figure */}
      <div
        className="absolute right-[10%] lg:right-[20%] top-1/2 -translate-y-1/2 w-[600px] h-[600px] lg:w-[900px] lg:h-[900px] pointer-events-none opacity-[0.04]"
        style={{
          background:
            'conic-gradient(from 0deg, transparent 0deg, rgba(245,158,11,0.8) 2deg, transparent 4deg, transparent 30deg, rgba(0,106,78,0.6) 32deg, transparent 34deg, transparent 60deg, rgba(245,158,11,0.5) 62deg, transparent 64deg, transparent 90deg, rgba(0,106,78,0.4) 92deg, transparent 94deg, transparent 120deg, rgba(245,158,11,0.6) 122deg, transparent 124deg, transparent 150deg, rgba(0,106,78,0.5) 152deg, transparent 154deg, transparent 180deg, rgba(245,158,11,0.4) 182deg, transparent 184deg, transparent 210deg, rgba(0,106,78,0.6) 212deg, transparent 214deg, transparent 240deg, rgba(245,158,11,0.5) 242deg, transparent 244deg, transparent 270deg, rgba(0,106,78,0.4) 272deg, transparent 274deg, transparent 300deg, rgba(245,158,11,0.6) 302deg, transparent 304deg, transparent 330deg, rgba(0,106,78,0.5) 332deg, transparent 334deg, transparent 360deg)',
          borderRadius: '50%',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col-reverse lg:flex-row items-center gap-4 lg:gap-0 pt-24 lg:pt-0">
        {/* Left — Bold text + CTA */}
        <div className="lg:w-[48%] text-center lg:text-left lg:self-center relative z-20">
          {/* Thin gold ornamental line */}
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 80, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="h-px bg-gradient-to-r from-gold-accent/60 to-transparent mb-8 hidden lg:block"
          />

          <h1
            className={`text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[1.05] tracking-tight ${isBn ? 'font-bangla' : 'font-heading'}`}
          >
            {words.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 60, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  duration: 0.8,
                  delay: 0.5 + i * 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block mr-[0.22em]"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className={`text-white/45 text-lg lg:text-xl mt-7 max-w-lg mx-auto lg:mx-0 leading-relaxed ${isBn ? 'font-bangla' : ''}`}
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.7 }}
            className="mt-10 flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start"
          >
            <a
              href="#about"
              className={`group relative inline-block bg-revolution-red hover:bg-dark-red text-white font-bold px-10 py-4 rounded-lg transition-all duration-300 hover:scale-105 cta-glow text-lg tracking-wide ${isBn ? 'font-bangla' : 'font-heading'}`}
            >
              <span className="relative z-10">{t('hero.cta')}</span>
            </a>

            <div className="flex gap-5">
              {[Facebook, Twitter, Youtube].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.9 + i * 0.1, type: 'spring' }}
                  className="text-white/30 hover:text-gold-accent transition-all duration-300"
                >
                  <Icon size={22} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right — COMMANDING figure image with 3D depth */}
        <div className="lg:w-[52%] flex justify-center lg:justify-end relative">
          <motion.div
            initial={{ opacity: 0, y: 120, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 1.4,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ perspective: 1200 }}
          >
            <motion.div
              style={{ rotateX, rotateY }}
              className="relative"
            >
              {/* Warm ambient glow directly behind figure */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <motion.div
                  animate={{
                    scale: [1, 1.05, 1],
                    opacity: [0.12, 0.22, 0.12],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="w-[110%] h-[70%] rounded-full bg-primary/20 blur-[100px]"
                />
              </div>

              {/* The figure — large, free-standing, floating */}
              <motion.img
                src={heroImg}
                alt="Nasiruddin Patwary"
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative z-10 w-72 sm:w-96 lg:w-[30rem] xl:w-[36rem] h-auto max-h-[82vh] object-contain drop-shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
                style={{ transformStyle: 'preserve-3d' }}
              />

              {/* Ground shadow beneath figure */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[60%] h-6 bg-black/20 blur-xl rounded-full z-0" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="text-white/25" size={28} />
        </motion.div>
      </motion.div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
