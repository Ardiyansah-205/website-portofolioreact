import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

const wordVariants = {
  hidden: { opacity: 0, y: 12, filter: "blur(5px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function TextReveal({ text, className = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const reduce = useReducedMotion();
  const words = text.split(" ");

  return (
    <motion.h2
      ref={ref}
      data-text-reveal
      aria-label={text}
      className={className}
      initial={reduce ? false : "hidden"}
      animate={reduce || isInView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.06 } },
      }}
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`} aria-hidden="true">
          <motion.span className="inline-block" variants={wordVariants}>
            {word}
          </motion.span>
          {index < words.length - 1 ? " " : ""}
        </span>
      ))}
    </motion.h2>
  );
}
