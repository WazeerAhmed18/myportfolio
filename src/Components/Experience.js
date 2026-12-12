"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { experience } from "@/data/portfolio";
import SectionLabel from "./ui/SectionLabel";
import { MaskText, EASE } from "./ui/Reveal";
import { TechChip } from "./ui/TechIcon";

function Role({ job, index, total }) {
  return (
    <motion.article
      className="group relative grid gap-6 pb-20 pl-10 sm:pl-16 lg:grid-cols-12 lg:gap-8"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, ease: EASE }}
    >
      {/* Marker */}
      <span className="absolute left-0 top-2 -translate-x-1/2" aria-hidden="true">
        <span className="relative grid h-5 w-5 place-items-center rounded-full border border-white/25 bg-ink transition-colors duration-500 group-hover:border-signal">
          <span className={`h-2 w-2 rounded-full ${index === 0 ? "animate-pulse-dot bg-signal" : "bg-paper/50 group-hover:bg-signal"}`} />
        </span>
      </span>

      <header className="lg:col-span-5">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-paper-mute">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <span className={`chip ${index === 0 ? "border-signal/40 text-signal" : ""}`}>{job.period}</span>
        </div>
        <h3 className="mt-5 font-serif text-5xl italic leading-none tracking-tight transition-colors duration-500 group-hover:text-signal sm:text-6xl">
          {job.company}
        </h3>
        <p className="mt-3 text-lg font-medium">{job.role}</p>
        <p className="label mt-1">{job.location}</p>
      </header>

      <div className="lg:col-span-7">
        <p className="max-w-2xl text-lg leading-relaxed text-paper">{job.summary}</p>
        <ul className="mt-6 space-y-3">
          {job.highlights.map((h, i) => (
            <motion.li
              key={i}
              className="flex gap-4 text-paper-dim"
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.1 + i * 0.06 }}
            >
              <span className="mt-[0.7em] h-px w-4 shrink-0 bg-signal/70" aria-hidden="true" />
              <span>{h}</span>
            </motion.li>
          ))}
        </ul>
        <ul className="mt-7 flex flex-wrap gap-2" aria-label="Technologies used">
          {job.stack.map((id) => (
            <li key={id}>
              <TechChip id={id} />
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

export default function Experience() {
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const pct = useTransform(scrollYProgress, (v) => `${Math.round(v * 100)}%`);

  return (
    <section id="experience" className="relative border-t border-white/10 py-28 sm:py-40" aria-labelledby="experience-title">
      <div className="shell">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <SectionLabel index="02">Experience</SectionLabel>
            <h2 id="experience-title" className="mt-8 text-display font-semibold">
              <MaskText text="Where I've" className="block" />
              <MaskText text="been building" className="block font-serif font-normal italic text-paper/90" delay={0.15} />
            </h2>
          </div>
          <p className="max-w-sm text-paper-dim">
            Three teams, three very different problems — a precious-metals platform, clinical software, and real-time AI. Same habit: ship it, then make it better.
          </p>
        </div>

        <div ref={listRef} className="relative mt-20">
          {/* Track + scroll-driven fill */}
          <div className="absolute bottom-0 left-0 top-2 w-px bg-white/10" aria-hidden="true">
            <motion.div style={{ scaleY: progress }} className="h-full w-full origin-top bg-signal" />
          </div>
          <motion.span
            className="label absolute -left-2 -top-10 hidden text-signal sm:block"
            aria-hidden="true"
          >
            {pct}
          </motion.span>

          {experience.map((job, i) => (
            <Role key={job.company} job={job} index={i} total={experience.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
