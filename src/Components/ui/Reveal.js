"use client";
import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

/** Fades + lifts children into view once. */
export function Reveal({ children, delay = 0, y = 28, className = "", as = "div", once = true, amount = 0.3 }) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </MotionTag>
  );
}

/** Splits text into words that rise out of a clipping mask, staggered. */
export function MaskText({ text, className = "", delay = 0, stagger = 0.06, as = "span", animate }) {
  const MotionTag = motion[as];
  const words = text.split(" ");
  const trigger = animate === undefined ? { whileInView: "show", viewport: { once: true, amount: 0.6 } } : { animate: animate ? "show" : "hidden" };

  return (
    <MotionTag className={className} initial="hidden" {...trigger}>
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden="true">
          <motion.span
            className="inline-block will-change-transform"
            variants={{
              hidden: { y: "110%", rotate: 4 },
              show: { y: "0%", rotate: 0, transition: { duration: 1, ease: EASE, delay: delay + i * stagger } },
            }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </MotionTag>
  );
}

export { EASE };
