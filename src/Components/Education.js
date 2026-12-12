"use client";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { education, schooling } from "@/data/portfolio";
import SectionHeader from "./ui/SectionHeader";
import { EASE } from "./ui/Reveal";

/** Oldest first: 10th → 12th → Engineering. */
const steps = [
  ...schooling.map((s) => ({
    key: s.level,
    years: `${s.start} — ${s.end}`,
    tag: s.board || "School",
    title: s.level,
    school: s.school,
    value: s.percentage,
    max: 100,
    unit: "%",
    metric: "Score",
  })),
  {
    key: "degree",
    years: `${education.start} — ${education.end}`,
    tag: "Undergraduate",
    title: education.degree,
    school: education.school,
    value: education.cgpa,
    max: education.scale,
    unit: ` / ${education.scale}`,
    metric: "CGPA",
    highlight: true,
  },
];

function Metric({ value, max, unit, label, highlight }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const [shown, setShown] = useState(0);
  const decimals = Number.isInteger(value) ? 0 : 2;

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, { duration: 1.5, ease: EASE, onUpdate: setShown });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <div ref={ref}>
      <div className="flex items-baseline justify-between gap-3">
        <span className="label">{label}</span>
        <span className="text-2xl font-semibold tabular-nums tracking-tight">
          {shown.toFixed(decimals)}
          <span className="text-sm font-normal text-muted">{unit}</span>
        </span>
      </div>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-raised" aria-hidden="true">
        <motion.div
          className={`h-full origin-left rounded-full ${highlight ? "bg-accent" : "bg-fg/70"}`}
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: value / max } : {}}
          transition={{ duration: 1.5, ease: EASE }}
        />
      </div>
      <span className="sr-only">
        {label} {value}
        {unit.trim() === "%" ? " percent" : ` out of ${max}`}
      </span>
    </div>
  );
}

export default function Education() {
  return (
    <section id="education" className="relative border-t border-line py-20 sm:py-28" aria-labelledby="education-title">
      <div className="shell">
        <SectionHeader index="05" kicker="Education" id="education-title" title="From school to" accent="engineering." />

        <ol className="relative mt-12 grid gap-4 md:grid-cols-3">
          {/* Connecting line (desktop) */}
          <motion.span
            className="absolute left-0 right-0 top-[27px] hidden h-px origin-left bg-line md:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.4, ease: EASE }}
            aria-hidden="true"
          />
          {steps.map((s, i) => (
            <motion.li
              key={s.key}
              className="relative flex flex-col"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.15 }}
            >
              <div className="flex items-center gap-3 md:h-14">
                <span
                  className={`relative z-10 grid h-7 w-7 place-items-center rounded-full border font-mono text-[10px] ${
                    s.highlight ? "border-accent bg-accent text-on-accent" : "border-line bg-bg text-muted"
                  }`}
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <span className={`label ${s.highlight ? "!text-accent" : ""}`}>{s.years}</span>
              </div>
              <article className={`mt-3 flex flex-1 flex-col rounded-2xl border bg-surface p-6 transition-shadow duration-300 hover:shadow-soft ${s.highlight ? "border-accent/40" : "border-line"}`}>
                <span className="chip w-fit">{s.tag}</span>
                <h3 className="mt-4 text-h3 font-semibold">{s.title}</h3>
                <p className="mt-1 text-[14px] text-muted">{s.school}</p>
                <div className="mt-auto pt-8">
                  <Metric value={s.value} max={s.max} unit={s.unit} label={s.metric} highlight={s.highlight} />
                </div>
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
