import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import GradientBlob from '../ui/GradientBlob';
import ParticleField from '../ui/ParticleField';
import { useSiteData } from '../../context/SiteContext';

export default function Hero() {
  const { siteData } = useSiteData();
  const { hero } = siteData;

  const scrollToWork = () => {
    document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Particles */}
      <ParticleField />

      {/* Gradient Blobs */}
      <GradientBlob className="-top-32 -left-32" color1="#6366f1" color2="#a855f7" size={700} delay={0} />
      <GradientBlob className="top-1/3 -right-64" color1="#a855f7" color2="#22d3ee" size={600} delay={5} />
      <GradientBlob className="bottom-0 left-1/3" color1="#22d3ee" color2="#6366f1" size={500} delay={10} />

      {/* Grid overlay */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(99,102,241,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-8">
            <span className="inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase px-4 py-2 rounded-full glass border border-indigo-500/20 text-indigo-400">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
              {hero.badge}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-syne font-extrabold text-white leading-[0.95] tracking-tight mb-6"
            style={{ fontSize: 'clamp(3.5rem, 9vw, 8rem)' }}
          >
            {hero.headline.split('\n').map((line, i) => (
              <span key={i} className="block">
                {i === 1 ? (
                  <span className="gradient-text">{line}</span>
                ) : (
                  line
                )}
              </span>
            ))}
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed mb-10"
          >
            {hero.subheadline}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button onClick={scrollToWork} className="btn-primary group">
              {hero.cta1}
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
            </button>
            <button onClick={scrollToContact} className="btn-ghost group">
              <Play size={14} className="fill-current" />
              {hero.cta2}
            </button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-8 mt-16 pt-16 border-t border-white/5"
          >
            {[
              { val: '240+', label: 'Projects' },
              { val: '98%', label: 'Satisfaction' },
              { val: '8yrs', label: 'Experience' },
            ].map(({ val, label }) => (
              <div key={label} className="text-center">
                <div className="font-syne font-bold text-2xl text-white">{val}</div>
                <div className="text-xs text-slate-500 mt-0.5">{label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-px h-10 bg-gradient-to-b from-transparent via-indigo-500/60 to-transparent" />
      </motion.div>
    </section>
  );
}
