import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useCountUp } from '../../hooks/useCountUp';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useSiteData } from '../../context/SiteContext';

function StatItemConnected({ value, suffix, label }) {
  const { ref, visible } = useScrollReveal({ threshold: 0.4 });
  const { count, start } = useCountUp(value, 1800);
  const startedRef = useRef(false);

  useEffect(() => {
    if (visible && !startedRef.current) {
      startedRef.current = true;
      start();
    }
  }, [visible]);

  return (
    <div ref={ref} className="flex flex-col items-center text-center px-4 py-6">
      <span className="font-syne font-extrabold gradient-text leading-none" style={{ fontSize: 'clamp(2.8rem, 6vw, 4.5rem)' }}>
        {count}{suffix}
      </span>
      <div className="w-12 h-px my-3 bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 rounded-full" />
      <span className="text-sm text-slate-500 tracking-wide">{label}</span>
    </div>
  );
}

export default function Stats() {
  const { siteData } = useSiteData();

  return (
    <section className="py-24 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% 50%, rgba(99,102,241,0.05) 0%, transparent 70%)',
        }}
      />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          className="glass rounded-3xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/5">
            {siteData.stats.map((stat) => (
              <StatItemConnected
                key={stat.id}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
