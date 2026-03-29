import { motion } from 'framer-motion';

export default function GlassCard({ children, className = '', hover = true, glow = false }) {
  return (
    <motion.div
      className={`glass rounded-2xl ${hover ? 'card-hover' : ''} ${glow ? 'shadow-lg shadow-indigo-500/10' : ''} ${className}`}
    >
      {children}
    </motion.div>
  );
}
