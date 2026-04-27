import { motion } from 'framer-motion';

export default function AnimatedLogo({ className = "" }) {
  const text = "TECHFTABDUL";

  const container = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.1,
      },
    },
    hover: {
      transition: {
        staggerChildren: 0.04,
      },
    },
  };

  const letter = {
    hidden: { y: "100%", opacity: 0 },
    visible: {
      y: "0%",
      opacity: 1,
      transition: { type: "spring", damping: 15, stiffness: 200 },
    },
    hover: {
      y: ["0%", "-15%", "0%"],
      transition: { type: "spring", damping: 12, stiffness: 250 },
    },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      className={`inline-flex items-center justify-center overflow-visible ${className}`}
      style={{ originX: 0 }}
    >
      {text.split("").map((char, index) => (
        <motion.span key={index} variants={letter} className="inline-block">
          {char}
        </motion.span>
      ))}
      <motion.span variants={letter} className="text-gray-400 inline-block">
        .
      </motion.span>
    </motion.div>
  );
}
