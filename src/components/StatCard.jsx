import { motion } from 'framer-motion';
import { useCountUp } from '../hooks/useCountUp';

export default function StatCard({ icon: Icon, value, suffix = '', label, index = 0 }) {
  const { count, ref } = useCountUp(value, 2000);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6, scale: 1.03 }}
      className="glass rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-5 text-center group cursor-default transition-shadow duration-500 hover:shadow-lg"
    >
      <Icon
        className="mx-auto mb-2 sm:mb-3 text-gold-accent w-5 h-5 sm:w-6 sm:h-6"
        strokeWidth={1.5}
      />
      <div className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold text-charcoal leading-none">
        {count.toLocaleString()}
        {suffix}
      </div>
      <div className="text-[10px] sm:text-xs text-muted-gray mt-1.5 sm:mt-2 font-medium uppercase tracking-wider">{label}</div>
      <div className="mt-2 sm:mt-3 mx-auto w-6 sm:w-8 h-px bg-gradient-to-r from-transparent via-gold-accent/40 to-transparent" />
    </motion.div>
  );
}
