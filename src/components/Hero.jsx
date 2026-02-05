import { useRef, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useMotionValue, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { ChevronDown, Facebook, Twitter, Youtube } from 'lucide-react';
import FloatingShapes from './FloatingShapes';
import heroImg from '../assets/images/nasirFirstRaised.png';

// Hook to detect mobile/touch devices for performance optimization
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024 || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile, { passive: true });
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return isMobile;
}

export default function Hero() {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language === 'bn';
  const heading = t('hero.heading');
  const words = heading.split(' ');

  const isMobile = useIsMobile();
  const prefersReducedMotion = useReducedMotion();

  // Mouse-tracking 3D parallax - only active on desktop
  const containerRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Disable springs on mobile for better performance
  const springConfig = isMobile ? { stiffness: 0, damping: 0 } : { stiffness: 80, damping: 30 };
  const glowSpringConfig = isMobile ? { stiffness: 0, damping: 0 } : { stiffness: 40, damping: 30 };

  const rotateX = useSpring(useTransform(mouseY, [-400, 400], [4, -4]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-400, 400], [-4, 4]), springConfig);

  // Background glow parallax — moves opposite to figure for depth
  const glowX = useSpring(useTransform(mouseX, [-400, 400], [15, -15]), glowSpringConfig);
  const glowY = useSpring(useTransform(mouseY, [-400, 400], [15, -15]), glowSpringConfig);

  // Only track mouse on desktop
  const handleMouseMove = (e) => {
    if (isMobile) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - (rect.left + rect.width / 2));
    mouseY.set(e.clientY - (rect.top + rect.height / 2));
  };

  const handleMouseLeave = () => {
    if (isMobile) return;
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
      <FloatingShapes isMobile={isMobile} prefersReducedMotion={prefersReducedMotion} />

      {/* Radial "sunrise" glow behind the figure — political hope motif */}
      {/* On mobile: static glow for better performance */}
      {isMobile ? (
        <div className="absolute right-[5%] lg:right-[12%] top-1/2 -translate-y-1/2 pointer-events-none z-[1]">
          <div
            className="w-[400px] h-[400px] sm:w-[500px] sm:h-[500px]"
            style={{
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(0,106,78,0.18) 0%, rgba(245,158,11,0.06) 35%, transparent 70%)',
              willChange: 'auto',
            }}
          />
        </div>
      ) : (
        <motion.div
          style={{ x: glowX, y: glowY, willChange: 'transform' }}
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
      )}

      {/* Subtle radial rays — very faint light streaks behind figure */}
      {/* Hidden on mobile for performance - complex conic-gradient is expensive */}
      {!isMobile && (
        <div
          className="absolute right-[10%] lg:right-[20%] top-1/2 -translate-y-1/2 w-[600px] h-[600px] lg:w-[900px] lg:h-[900px] pointer-events-none opacity-[0.04]"
          style={{
            background:
              'conic-gradient(from 0deg, transparent 0deg, rgba(245,158,11,0.8) 2deg, transparent 4deg, transparent 30deg, rgba(0,106,78,0.6) 32deg, transparent 34deg, transparent 60deg, rgba(245,158,11,0.5) 62deg, transparent 64deg, transparent 90deg, rgba(0,106,78,0.4) 92deg, transparent 94deg, transparent 120deg, rgba(245,158,11,0.6) 122deg, transparent 124deg, transparent 150deg, rgba(0,106,78,0.5) 152deg, transparent 154deg, transparent 180deg, rgba(245,158,11,0.4) 182deg, transparent 184deg, transparent 210deg, rgba(0,106,78,0.6) 212deg, transparent 214deg, transparent 240deg, rgba(245,158,11,0.5) 242deg, transparent 244deg, transparent 270deg, rgba(0,106,78,0.4) 272deg, transparent 274deg, transparent 300deg, rgba(245,158,11,0.6) 302deg, transparent 304deg, transparent 330deg, rgba(0,106,78,0.5) 332deg, transparent 334deg, transparent 360deg)',
            borderRadius: '50%',
          }}
        />
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full flex flex-col-reverse lg:flex-row items-center gap-4 lg:gap-0 pt-20 sm:pt-24 lg:pt-0">
        {/* Left — Bold text + CTA */}
        <div className="lg:w-[48%] text-center lg:text-left lg:self-center relative z-20">
          {/* Dramatic diagonal stripe accent - political poster style */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -left-4 sm:-left-8 lg:-left-20 top-1/2 -translate-y-1/2 w-2 sm:w-3 h-[120%] bg-gradient-to-b from-gold-accent via-revolution-red to-gold-accent origin-center -skew-x-12 hidden lg:block"
            style={{
              boxShadow: '0 0 40px rgba(244, 42, 65, 0.3), 0 0 80px rgba(245, 158, 11, 0.2)',
            }}
          />

          {/* Thin gold ornamental line */}
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 100, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="h-0.5 bg-gradient-to-r from-gold-accent to-transparent mb-6 sm:mb-8 hidden lg:block"
          />

          <h1
            className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-black leading-[0.95] hero-text-dramatic ${isBn ? 'font-bangla-display' : 'font-display'}`}
          >
            {words.map((word, i) => {
              // Assign dramatic colors: BUILDING=gold, TOMORROW'S=white, BANGLADESH=red
              const colorClass = i === 0
                ? 'hero-word-gold'
                : i === words.length - 1
                  ? 'hero-word-red'
                  : 'hero-word-white';

              return (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 80, scale: 0.8, rotateX: -30 }}
                  animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                  transition={{
                    duration: 1,
                    delay: 0.4 + i * 0.25,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`inline-block mr-[0.15em] ${colorClass}`}
                  style={{ display: 'inline-block' }}
                >
                  {word}
                </motion.span>
              );
            })}
          </h1>

          {/* Dramatic underline accent */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
            className="h-1 sm:h-1.5 w-32 sm:w-48 lg:w-64 bg-gradient-to-r from-gold-accent via-revolution-red to-gold-accent mt-4 sm:mt-6 mx-auto lg:mx-0 origin-left rounded-full"
            style={{ boxShadow: '0 0 20px rgba(244, 42, 65, 0.4)' }}
          />

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6 }}
            className={`text-white/60 text-sm sm:text-base lg:text-lg xl:text-xl mt-5 sm:mt-6 lg:mt-7 max-w-lg mx-auto lg:mx-0 leading-relaxed font-medium tracking-wide ${isBn ? 'font-bangla' : 'font-display uppercase'}`}
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.9 }}
            className="mt-8 sm:mt-10 lg:mt-12 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 justify-center lg:justify-start"
          >
            <motion.a
              href="#about"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={`group relative inline-block bg-gradient-to-r from-revolution-red to-dark-red text-white font-black px-8 sm:px-10 lg:px-12 py-3.5 sm:py-4 lg:py-5 transition-all duration-300 cta-glow text-sm sm:text-base lg:text-lg tracking-widest uppercase ${isBn ? 'font-bangla' : 'font-display'}`}
              style={{
                clipPath: 'polygon(0 0, 100% 0, 95% 100%, 5% 100%)',
                boxShadow: '0 8px 32px rgba(244, 42, 65, 0.4)',
              }}
            >
              <span className="relative z-10">{t('hero.cta')}</span>
              {/* Shine effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </motion.a>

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
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 120, scale: prefersReducedMotion ? 1 : 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: prefersReducedMotion ? 0.3 : 1.4,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ perspective: isMobile ? 'none' : 1200 }}
          >
            <motion.div
              style={isMobile ? {} : { rotateX, rotateY, willChange: 'transform' }}
              className="relative"
            >
              {/* Warm ambient glow directly behind figure */}
              {/* Static on mobile, animated on desktop */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                {isMobile || prefersReducedMotion ? (
                  <div className="w-[110%] h-[70%] rounded-full bg-primary/20 blur-[80px] opacity-[0.17]" />
                ) : (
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
                )}
              </div>

              {/* The figure — large, free-standing, floating on desktop only */}
              {isMobile || prefersReducedMotion ? (
                <img
                  src={heroImg}
                  alt="Nasiruddin Patwary"
                  className="relative z-10 w-48 sm:w-64 md:w-80 lg:w-[26rem] xl:w-[32rem] 2xl:w-[36rem] h-auto max-h-[50vh] sm:max-h-[60vh] lg:max-h-[82vh] object-contain drop-shadow-[0_15px_40px_rgba(0,0,0,0.35)]"
                />
              ) : (
                <motion.img
                  src={heroImg}
                  alt="Nasiruddin Patwary"
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="relative z-10 w-48 sm:w-64 md:w-80 lg:w-[26rem] xl:w-[32rem] 2xl:w-[36rem] h-auto max-h-[50vh] sm:max-h-[60vh] lg:max-h-[82vh] object-contain drop-shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
                  style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
                />
              )}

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
