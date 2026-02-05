import { motion } from 'framer-motion';

export default function TimelineNode({ year, title, description, index, isLeft }) {
  return (
    <div className={`relative flex items-center mb-10 sm:mb-12 md:mb-16 ${isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
      {/* Content card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -60 : 60, filter: 'blur(4px)' }}
        whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className={`w-full lg:w-5/12 ${isLeft ? 'lg:pr-12 lg:text-right' : 'lg:pl-12'} pl-8 sm:pl-10 lg:pl-0`}
      >
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3 }}
          className="group bg-white rounded-lg sm:rounded-xl p-4 sm:p-5 md:p-6 shadow-md hover:shadow-xl transition-all duration-500 relative"
        >
          {/* Top accent */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/15 to-transparent" />

          <div className="flex items-center gap-2 sm:gap-3 mb-2" style={{ flexDirection: isLeft ? 'row-reverse' : 'row' }}>
            <span className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-charcoal">{year}</span>
            <span className="w-6 sm:w-8 md:w-10 h-px bg-gradient-to-r from-gold-accent/50 to-transparent" style={{ direction: isLeft ? 'rtl' : 'ltr' }} />
          </div>
          <h3 className="font-display text-sm sm:text-base md:text-lg font-bold text-primary mt-1 uppercase tracking-wide group-hover:text-deep-green transition-colors duration-300">
            {title}
          </h3>
          <p className="text-muted-gray text-xs sm:text-sm mt-2 leading-relaxed">{description}</p>
        </motion.div>
      </motion.div>

      {/* Center marker */}
      <div className="absolute left-0 lg:left-1/2 lg:-translate-x-1/2 flex items-center justify-center">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, type: 'spring', delay: 0.2 }}
          className="relative"
        >
          {/* Soft outer glow */}
          <div className="absolute inset-[-8px] rounded-full bg-gold-accent/10 blur-md" />
          {/* Core dot */}
          <div className="w-4 h-4 rounded-full bg-gold-accent border-4 border-white shadow-lg relative z-10" />
        </motion.div>
      </div>

      {/* Spacer */}
      <div className="hidden lg:block lg:w-5/12" />
    </div>
  );
}
