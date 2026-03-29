import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useSiteData } from '../../context/SiteContext';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function Work() {
  const { siteData } = useSiteData();
  const [activeCategory, setActiveCategory] = useState('All');

  // Derive unique categories
  const categories = [
    'All',
    ...Array.from(new Set(siteData.work.map((item) => item.category))),
  ];

  const filteredWork =
    activeCategory === 'All'
      ? siteData.work
      : siteData.work.filter((item) => item.category === activeCategory);

  return (
    <section id="work" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-5">
          <span className="block w-8 h-px bg-indigo-500" />
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
            Selected Work
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-syne font-extrabold text-white mb-10 leading-tight">
          Projects That
          <br />
          <span className="gradient-text">Define Excellence</span>
        </h2>

        {/* Category filter pills */}
        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-500/20'
                  : 'glass text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Work grid with AnimatePresence for filter transitions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            layout
          >
            {filteredWork.map((item) => (
              <motion.div
                key={item.id}
                className="rounded-2xl overflow-hidden group cursor-pointer"
                variants={cardVariants}
                layout
                whileInView="visible"
                viewport={{ once: true }}
              >
                {/* Gradient thumbnail */}
                <div
                  className="relative aspect-video"
                  style={{
                    background: `linear-gradient(135deg, ${item.gradient[0]}, ${item.gradient[1]})`,
                  }}
                >
                  {/* Hover overlay — slides up from bottom */}
                  <motion.div
                    className="absolute inset-0 bg-black/70 backdrop-blur-sm flex flex-col justify-end p-6"
                    initial={{ y: '100%' }}
                    whileHover={{ y: 0 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                  >
                    {/* Category badge */}
                    <span className="inline-block text-xs font-semibold uppercase tracking-widest text-indigo-300 mb-2">
                      {item.category}
                    </span>

                    {/* Title */}
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-syne font-bold text-lg text-white leading-tight">
                        {item.title}
                      </h3>
                      <ArrowUpRight
                        size={20}
                        className="text-white mt-1 flex-shrink-0"
                      />
                    </div>

                    {/* Description */}
                    <p className="text-slate-300 text-sm mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
