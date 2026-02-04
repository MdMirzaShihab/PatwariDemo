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
      className="relative bg-gradient-to-br from-charcoal via-[#0a2a22] to-deep-green py-24 lg:py-32 overflow-hidden noise-overlay"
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

      {/* Ambient glow orbs */}
      <div className="absolute top-1/3 left-1/4 w-72 h-72 rounded-full bg-primary/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-48 h-48 rounded-full bg-gold-accent/[0.03] blur-[80px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Opening quote mark */}
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 0.25, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="block text-gold-accent text-8xl lg:text-9xl font-display-serif leading-none select-none mb-[-2rem]"
          style={{ textShadow: '0 0 40px rgba(245,158,11,0.15)' }}
          aria-hidden="true"
        >
          &ldquo;
        </motion.span>

        {/* Quote text — word-by-word reveal with blur */}
        <blockquote className={`text-white text-xl sm:text-2xl lg:text-4xl italic leading-relaxed font-display-serif ${isBn ? 'font-bangla' : ''}`}>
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
          whileInView={{ opacity: 0.25 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: words.length * 0.06 }}
          className="block text-gold-accent text-8xl lg:text-9xl font-display-serif leading-none select-none mt-[-1rem]"
          style={{ textShadow: '0 0 40px rgba(245,158,11,0.15)' }}
          aria-hidden="true"
        >
          &rdquo;
        </motion.span>

        {/* Attribution with accent line */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: words.length * 0.06 + 0.3 }}
          className="flex items-center gap-3 justify-center mt-6"
        >
          <span className="w-8 h-px bg-gold-accent/30" />
          <p className={`text-muted-gray text-lg ${isBn ? 'font-bangla' : ''}`}>
            {t('quotes.attribution')}
          </p>
          <span className="w-8 h-px bg-gold-accent/30" />
        </motion.div>
      </div>

      {/* Bottom edge glow line */}
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
