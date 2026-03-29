import { motion } from 'framer-motion';

export default function GradientBlob({ className = '', color1 = '#6366f1', color2 = '#a855f7', delay = 0, size = 600 }) {
  return (
    <motion.div
      className={`absolute rounded-full pointer-events-none select-none ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color1}22 0%, ${color2}11 50%, transparent 70%)`,
        filter: 'blur(80px)',
      }}
      animate={{
        x: [0, 30, -20, 0],
        y: [0, -50, 20, 0],
        scale: [1, 1.1, 0.95, 1],
      }}
      transition={{
        duration: 20,
        ease: 'easeInOut',
        repeat: Infinity,
        delay,
      }}
    />
  );
}
