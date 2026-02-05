import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import quotesBg from '../assets/images/nasirDarkEdit.png';

export default function Quotes() {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language === 'bn';
  const quote = t('quotes.quote');
  const words = quote.split(' ');

  return (
    <section
      id="quotes"
      className="relative bg-gradient-to-br from-charcoal via-[#061a15] to-deep-green py-16 sm:py-20 md:py-28 lg:py-36 overflow-hidden noise-overlay"
    >
      {/* Background image — atmospheric */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 lg:w-2/5 opacity-15 pointer-events-none">
        <img
          src={quotesBg}
          alt=""
          className="w-full h-full object-cover object-top"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-transparent" />
      </div>

      {/* Ambient warm glows */}
      <div className="absolute top-1/3 left-1/4 w-72 h-72 rounded-full bg-primary/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-48 h-48 rounded-full bg-gold-accent/[0.03] blur-[80px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Opening quote mark — large, gold, decorative */}
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 0.5, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="block text-gold-accent text-[6rem] sm:text-[8rem] md:text-[10rem] lg:text-[14rem] font-display-serif leading-none select-none mb-[-2.5rem] sm:mb-[-3rem] md:mb-[-4rem] lg:mb-[-5rem]"
          style={{ textShadow: '0 0 80px rgba(245,158,11,0.15)' }}
          aria-hidden="true"
        >
          &ldquo;
        </motion.span>

        {/* Quote — word-by-word typewriter reveal */}
        <blockquote className={`text-white text-xl sm:text-2xl md:text-3xl lg:text-5xl xl:text-6xl font-semibold leading-relaxed ${isBn ? 'font-bangla-display' : 'font-display-serif italic'}`}>
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.4, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block mr-[0.3em]"
            >
              {word}
            </motion.span>
          ))}
        </blockquote>

        {/* Closing quote mark */}
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.5 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: words.length * 0.06 }}
          className="block text-gold-accent text-[6rem] sm:text-[8rem] md:text-[10rem] lg:text-[14rem] font-display-serif leading-none select-none mt-[-2rem] sm:mt-[-2.5rem] md:mt-[-3rem] lg:mt-[-4rem]"
          style={{ textShadow: '0 0 80px rgba(245,158,11,0.15)' }}
          aria-hidden="true"
        >
          &rdquo;
        </motion.span>

        {/* Attribution with gold accents */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: words.length * 0.06 + 0.3 }}
          className="flex items-center gap-3 sm:gap-4 justify-center mt-6 sm:mt-8"
        >
          <span className="w-12 h-px bg-gold-accent/30" />
          <p className={`text-muted-gray text-lg font-medium ${isBn ? 'font-bangla' : 'font-display uppercase tracking-wider'}`}>
            {t('quotes.attribution')}
          </p>
          <span className="w-12 h-px bg-gold-accent/30" />
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
