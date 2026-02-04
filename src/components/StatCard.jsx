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
      whileHover={{ y: -4, scale: 1.02 }}
      className="glass rounded-xl p-4 text-center group cursor-default"
    >
      <div className="relative">
        <Icon
          className="mx-auto mb-2 text-gold-accent transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]"
          size={24}
          strokeWidth={1.5}
        />
      </div>
      <div className="font-heading text-2xl font-bold text-charcoal">
        {count.toLocaleString()}
        {suffix}
      </div>
      <div className="text-xs text-muted-gray mt-1">{label}</div>
      {/* Bottom accent line */}
      <div className="mt-3 mx-auto w-8 h-px bg-gradient-to-r from-transparent via-gold-accent/40 to-transparent" />
    </motion.div>
  );
}
