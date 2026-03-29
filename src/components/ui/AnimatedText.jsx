import { motion } from 'framer-motion';

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.03 } },
};

const charVariant = {
  hidden: { opacity: 0, y: 40, rotateX: -90 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function AnimatedText({ text, className = '', as: Tag = 'span' }) {
  const words = text.split(' ');

  return (
    <Tag className={className} style={{ perspective: '800px' }}>
      {words.map((word, wi) => (
        <motion.span
          key={wi}
          className="inline-block overflow-hidden mr-[0.25em]"
          variants={container}
          initial="hidden"
          animate="visible"
          custom={wi}
        >
          {word.split('').map((char, ci) => (
            <motion.span
              key={ci}
              className="inline-block"
              variants={charVariant}
              style={{ originY: '100%' }}
            >
              {char}
            </motion.span>
          ))}
        </motion.span>
      ))}
    </Tag>
  );
}
