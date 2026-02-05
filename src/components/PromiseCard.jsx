import { motion } from 'framer-motion';

export default function PromiseCard({ icon: Icon, title, description, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="group relative overflow-hidden cursor-default"
      style={{ perspective: '1000px' }}
    >
      <div
        className="relative h-full rounded-xl p-6 sm:p-7 transition-all duration-500"
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%)',
          border: '1px solid rgba(255, 255, 255, 0.06)',
          backdropFilter: 'blur(8px)',
        }}
      >
        {/* Left red accent stripe */}
        <div
          className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-revolution-red via-revolution-red/80 to-revolution-red/40 group-hover:w-1.5 transition-all duration-500"
          style={{
            boxShadow: '0 0 20px rgba(244, 42, 65, 0.4)',
          }}
        />

        {/* Hover glow effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(circle at 30% 30%, rgba(244, 42, 65, 0.08) 0%, transparent 60%)',
            }}
          />
        </div>

        {/* Promise number badge */}
        <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
          <span className="text-white/20 text-xs font-display font-bold">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        {/* Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', delay: index * 0.08 + 0.2 }}
          className="mb-5"
        >
          <div className="relative inline-flex">
            <Icon
              className="w-10 h-10 sm:w-12 sm:h-12 text-gold-accent transition-transform duration-500 group-hover:scale-110"
              strokeWidth={1.5}
            />
            {/* Icon glow */}
            <motion.div
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
              className="absolute inset-0 blur-xl bg-gold-accent/20 rounded-full"
            />
          </div>
        </motion.div>

        {/* Title */}
        <h3 className="font-display text-lg sm:text-xl font-bold text-white uppercase tracking-wide mb-3 group-hover:text-gold-accent transition-colors duration-300">
          {title}
        </h3>

        {/* Description */}
        <p className="text-white/50 text-sm leading-relaxed group-hover:text-white/70 transition-colors duration-300">
          {description}
        </p>

        {/* Bottom accent line on hover */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-revolution-red via-gold-accent to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
      </div>
    </motion.div>
  );
}
