import { motion, useReducedMotion } from "framer-motion";

export default function Reveal({ children, className = "" }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      data-motion-reveal
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
