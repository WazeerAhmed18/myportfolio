"use client";
import { motion } from "framer-motion";
import { EASE } from "./Reveal";

/** "(02) — Experience" style section index with a drawing hairline. */
export default function SectionLabel({ index, children, className = "" }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <span className="label text-signal">({index})</span>
      <motion.span
        className="h-px w-12 origin-left bg-paper/30"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: EASE }}
        aria-hidden="true"
      />
      <span className="label">{children}</span>
    </div>
  );
}
