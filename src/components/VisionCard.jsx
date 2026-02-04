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
      className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-500 relative overflow-hidden cursor-default"
    >
      {/* Top glow accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Icon with glow */}
      <div className="mb-5 relative">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.15 + 0.2, type: 'spring' }}
          className="relative"
        >
          {/* Icon glow backdrop */}
          <div className="absolute inset-0 flex items-center justify-start">
            <div className="w-12 h-12 rounded-full bg-primary/5 group-hover:bg-primary/10 blur-xl transition-all duration-500" />
          </div>
          <Icon
            className="text-primary relative z-10 transition-all duration-500 group-hover:text-deep-green"
            size={48}
            strokeWidth={1.5}
          />
        </motion.div>
      </div>

      <h3 className="font-heading text-xl font-bold text-charcoal mb-3 group-hover:text-deep-green transition-colors duration-300">
        {title}
      </h3>
      <p className="text-muted-gray text-sm leading-relaxed">{description}</p>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-primary/40 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
    </motion.div>
  );
}
