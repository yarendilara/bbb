import { motion } from 'framer-motion';
import { Layers, Monitor, Smartphone, Zap, BarChart2, Globe } from 'lucide-react';
import { useSiteData } from '../../context/SiteContext';

const iconMap = {
  Layers,
  Monitor,
  Smartphone,
  Zap,
  BarChart2,
  Globe,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function Services() {
  const { siteData } = useSiteData();

  return (
    <section id="services" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-5">
          <span className="block w-8 h-px bg-indigo-500" />
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
            What We Do
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-syne font-extrabold text-white mb-14 leading-tight">
          Services Built for
          <br />
          <span className="gradient-text">Impact</span>
        </h2>

        {/* Cards grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {siteData.services.map((service) => {
            const IconComponent = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                className="glass rounded-2xl p-7 card-hover"
                variants={itemVariants}
              >
                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                  style={{
                    backgroundColor: service.color + '20',
                    color: service.color,
                  }}
                >
                  {IconComponent && <IconComponent size={20} />}
                </div>

                {/* Title */}
                <h3 className="font-syne font-bold text-lg text-white mb-2">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* View all link */}
        <div className="mt-12 text-center">
          <a
            href="#"
            className="text-sm text-slate-500 hover:text-indigo-400 transition-colors duration-200"
          >
            View all services →
          </a>
        </div>
      </div>
    </section>
  );
}
