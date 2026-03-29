import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowRight, CheckCircle } from 'lucide-react';
import { useSiteData } from '../../context/SiteContext';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { y: 24, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const contactMeta = [
  { icon: Mail, key: 'email' },
  { icon: Phone, key: 'phone' },
  { icon: MapPin, key: 'address' },
];

export default function Contact() {
  const { siteData } = useSiteData();
  const contact = siteData.contact;

  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  const inputClass =
    'bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.08] w-full transition-all duration-200';

  return (
    <section id="contact" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* ─── Left: Info ─── */}
          <motion.div variants={itemVariants}>
            {/* Section label */}
            <div className="flex items-center gap-3 mb-5">
              <span className="block w-8 h-px bg-indigo-500" />
              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
                Let's Connect
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl md:text-5xl font-syne font-extrabold text-white mb-5 leading-tight">
              {contact.heading}
            </h2>

            {/* Subheading */}
            <p className="text-slate-400 text-base leading-relaxed mb-10">
              {contact.subheading}
            </p>

            {/* Contact info rows */}
            <div className="flex flex-col gap-5">
              {contactMeta.map(({ icon: Icon, key }) => (
                <div key={key} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl glass flex items-center justify-center text-indigo-400 flex-shrink-0">
                    <Icon size={18} />
                  </div>
                  <span className="text-slate-300 text-sm">{contact[key]}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ─── Right: Form ─── */}
          <motion.div
            className="glass rounded-2xl p-8"
            variants={itemVariants}
          >
            {submitted ? (
              /* Success state */
              <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                <CheckCircle size={56} className="text-emerald-400" />
                <h3 className="font-syne font-bold text-2xl text-white">
                  Message sent!
                </h3>
                <p className="text-slate-400 text-sm">
                  We'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email address"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>

                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={form.subject}
                  onChange={handleChange}
                  className={inputClass}
                />

                <textarea
                  name="message"
                  placeholder="Tell us about your project..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className={`${inputClass} resize-none`}
                />

                <button type="submit" className="btn-primary w-full mt-2 flex items-center justify-center gap-2">
                  Send Message
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
