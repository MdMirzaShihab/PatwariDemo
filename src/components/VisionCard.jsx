import { motion } from 'framer-motion';

export default function VisionCard({ icon: Icon, title, description, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
      style={{ perspective: '800px', transformStyle: 'preserve-3d' }}
      className="group bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 lg:p-8 shadow-md hover:shadow-xl transition-all duration-500 relative overflow-hidden cursor-default"
    >
      {/* Gold top accent on hover */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-accent/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="mb-4 sm:mb-5 lg:mb-6">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.15 + 0.2, type: 'spring' }}
        >
          <Icon
            className="text-primary transition-colors duration-500 group-hover:text-deep-green w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12"
            strokeWidth={1.5}
          />
        </motion.div>
      </div>

      <h3 className="font-display text-base sm:text-lg lg:text-xl font-bold text-charcoal mb-2 sm:mb-3 uppercase tracking-wide group-hover:text-deep-green transition-colors duration-300">
        {title}
      </h3>
      <p className="text-muted-gray text-xs sm:text-sm leading-relaxed font-medium">{description}</p>

      {/* Bottom accent line — green to gold */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-gold-accent/40 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
    </motion.div>
  );
}
