import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { useSiteData } from '../../context/SiteContext';

export default function Testimonials() {
  const { siteData } = useSiteData();
  const testimonials = siteData.testimonials;
  const [current, setCurrent] = useState(0);

  // Auto-play every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const testimonial = testimonials[current];

  return (
    <section className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <div className="flex items-center justify-center gap-3 mb-5">
          <span className="block w-8 h-px bg-indigo-500" />
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
            What Clients Say
          </span>
          <span className="block w-8 h-px bg-indigo-500" />
        </div>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-syne font-extrabold text-white mb-14 text-center leading-tight">
          Words That Matter
        </h2>

        {/* Carousel card */}
        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonial.id}
              className="glass rounded-3xl p-10 relative"
              style={{
                boxShadow:
                  '0 0 40px rgba(99,102,241,0.12), 0 1px 0 rgba(255,255,255,0.05) inset',
              }}
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -40, opacity: 0 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
            >
              {/* Large Quote icon */}
              <Quote
                size={56}
                className="absolute top-8 left-8 text-indigo-400"
                style={{ opacity: 0.3 }}
              />

              {/* Stars */}
              <div className="flex gap-1 mb-6 justify-end">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="text-amber-400 fill-amber-400"
                  />
                ))}
              </div>

              {/* Quote text */}
              <p className="text-white text-lg md:text-xl italic leading-relaxed mb-8 relative z-10">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                {/* Avatar initials */}
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-syne font-bold text-sm">
                    {testimonial.author
                      .split(' ')
                      .map((w) => w[0])
                      .join('')}
                  </span>
                </div>
                <div>
                  <p className="font-syne font-bold text-white">
                    {testimonial.author}
                  </p>
                  <p className="text-slate-500 text-sm">
                    {testimonial.title}, {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dot indicators */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current
                    ? 'w-6 bg-gradient-to-r from-indigo-500 to-violet-500'
                    : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
