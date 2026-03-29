import { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export default function CustomCursor() {
  const [isTouch, setIsTouch] = useState(false);
  const [hovering, setHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 500, damping: 30 });
  const dotY = useSpring(mouseY, { stiffness: 500, damping: 30 });
  const ringX = useSpring(mouseX, { stiffness: 200, damping: 20 });
  const ringY = useSpring(mouseY, { stiffness: 200, damping: 20 });

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouch(true);
      return;
    }

    const move = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const over = (e) => {
      const el = e.target.closest('[data-cursor="pointer"], a, button, [role="button"]');
      setHovering(!!el);
    };

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseover', over);
    document.body.style.cursor = 'none';

    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', over);
      document.body.style.cursor = '';
    };
  }, [mouseX, mouseY]);

  if (isTouch) return null;

  return (
    <>
      {/* Dot */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none rounded-full"
        style={{
          x: dotX,
          y: dotY,
          width: 8,
          height: 8,
          background: '#6366f1',
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
      {/* Ring */}
      <motion.div
        className="fixed top-0 left-0 z-[9998] pointer-events-none rounded-full border border-indigo-400/60"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: hovering ? 56 : 36,
          height: hovering ? 56 : 36,
          borderColor: hovering ? 'rgba(168, 85, 247, 0.8)' : 'rgba(99, 102, 241, 0.6)',
          backgroundColor: hovering ? 'rgba(99, 102, 241, 0.08)' : 'transparent',
        }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}
