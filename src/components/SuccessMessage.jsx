import { motion } from 'framer-motion'

const containerVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
}

const fadeUp = {
  initial: { opacity: 0, y: 15 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] },
  },
}

export default function SuccessMessage() {
  return (
    <motion.div
      className="success-container"
      variants={containerVariants}
      initial="initial"
      animate="animate"
    >
      {/* Animated Checkmark */}
      <motion.svg
        className="success-checkmark"
        viewBox="0 0 64 64"
        variants={fadeUp}
      >
        <motion.circle
          cx="32"
          cy="32"
          r="30"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeInOut', delay: 0.4 }}
        />
        <motion.path
          d="M20 33 L28 41 L44 25"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeInOut', delay: 0.9 }}
        />
      </motion.svg>

      <motion.h2 className="success-title" variants={fadeUp}>
        Thank you!
      </motion.h2>

      <motion.p className="success-text" variants={fadeUp}>
        Your response has been recorded.
        <br />
        We'll notify you when Cbubble launches.
      </motion.p>
    </motion.div>
  )
}
