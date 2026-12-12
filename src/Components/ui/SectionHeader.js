"use client";
import { motion } from "framer-motion";
import { EASE, MaskText, Reveal } from "./Reveal";

/**
 * Shared section heading: a numbered index rail on the left, title + intro on the right.
 * `title` is plain text; `accent` (optional) is appended in the serif accent face.
 */
export default function SectionHeader({ index, kicker, title, accent, intro, id, children }) {
  return (
    <header className="grid gap-6 lg:grid-cols-12 lg:gap-10">
      <div className="flex items-center gap-3 lg:col-span-3 lg:items-start lg:pt-2">
        <span className="font-mono text-[11px] tabular-nums text-accent">{index}</span>
        <motion.span
          className="h-px w-10 origin-left bg-line lg:mt-[7px]"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE }}
          aria-hidden="true"
        />
        <span className="label">{kicker}</span>
      </div>
      <div className="lg:col-span-9">
        <h2 id={id} className="max-w-3xl text-balance text-h2 font-semibold">
          <MaskText text={title} />
          {accent && (
            <>
              {" "}
              <MaskText text={accent} delay={0.12} className="font-serif font-normal italic text-accent" />
            </>
          )}
        </h2>
        {intro && (
          <Reveal delay={0.1} className="mt-4 max-w-2xl text-muted">
            {intro}
          </Reveal>
        )}
        {children}
      </div>
    </header>
  );
}
