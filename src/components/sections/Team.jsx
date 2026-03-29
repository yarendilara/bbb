import { motion } from 'framer-motion';
import { X, Link2 } from 'lucide-react';
import { useSiteData } from '../../context/SiteContext';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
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

function getInitials(name) {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('');
}

export default function Team() {
  const { siteData } = useSiteData();

  return (
    <section id="team" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-5">
          <span className="block w-8 h-px bg-indigo-500" />
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
            The Minds Behind
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-syne font-extrabold text-white mb-14 leading-tight">
          Meet the
          <br />
          <span className="gradient-text">Creative Force</span>
        </h2>

        {/* Team cards grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {siteData.team.map((member) => (
            <motion.div
              key={member.id}
              className="glass rounded-2xl p-7 card-hover text-center"
              variants={cardVariants}
            >
              {/* Avatar */}
              <div className="flex justify-center">
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${member.gradient[0]}, ${member.gradient[1]})`,
                  }}
                >
                  <span className="text-white font-syne font-bold text-xl">
                    {getInitials(member.name)}
                  </span>
                </div>
              </div>

              {/* Name */}
              <h3 className="font-syne font-bold text-lg text-white mt-4">
                {member.name}
              </h3>

              {/* Role */}
              <p className="text-indigo-400 text-sm mt-1">{member.role}</p>

              {/* Bio */}
              <p className="text-slate-500 text-sm mt-3 leading-relaxed">
                {member.bio}
              </p>

              {/* Social icons */}
              <div className="flex gap-2 mt-5 justify-center">
                <a
                  href={member.twitter}
                  className="w-8 h-8 glass rounded-lg flex items-center justify-center text-slate-500 hover:text-white transition-colors duration-200"
                  aria-label="Twitter"
                >
                  <X size={14} />
                </a>
                <a
                  href={member.linkedin}
                  className="w-8 h-8 glass rounded-lg flex items-center justify-center text-slate-500 hover:text-white transition-colors duration-200"
                  aria-label="LinkedIn"
                >
                  <Link2 size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
