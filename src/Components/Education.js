"use client";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { education, schooling } from "@/data/portfolio";
import SectionLabel from "./ui/SectionLabel";
import { MaskText, Reveal, EASE } from "./ui/Reveal";

function CgpaRing({ value, scale }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [shown, setShown] = useState(0);
  const R = 70;
  const C = 2 * Math.PI * R;

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, { duration: 1.8, ease: EASE, onUpdate: setShown });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <div ref={ref} className="relative h-44 w-44 rounded-full bg-ink-800 shadow-[0_0_0_18px_#121214] sm:h-52 sm:w-52">
      <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="80" cy="80" r={R} fill="none" stroke="rgba(237,234,227,0.08)" strokeWidth="6" />
        {Array.from({ length: scale }).map((_, i) => {
          const a = (i / scale) * Math.PI * 2;
          return (
            <line
              key={i}
              x1={80 + Math.cos(a) * 58}
              y1={80 + Math.sin(a) * 58}
              x2={80 + Math.cos(a) * 62}
              y2={80 + Math.sin(a) * 62}
              stroke="rgba(237,234,227,0.25)"
              strokeWidth="1"
            />
          );
        })}
        <motion.circle
          cx="80"
          cy="80"
          r={R}
          fill="none"
          stroke="#D4FF3A"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={C}
          initial={{ strokeDashoffset: C }}
          animate={inView ? { strokeDashoffset: C * (1 - value / scale) } : {}}
          transition={{ duration: 1.8, ease: EASE }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-5xl font-semibold tabular-nums tracking-tight">{shown.toFixed(2)}</span>
        <span className="label mt-1">CGPA / {scale}</span>
      </div>
      <span className="sr-only">
        CGPA {value} out of {scale}
      </span>
    </div>
  );
}

function ScoreBar({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, { duration: 1.6, ease: EASE, onUpdate: setShown });
    return () => controls.stop();
  }, [inView, value]);

  const decimals = Number.isInteger(value) ? 0 : 2;

  return (
    <div ref={ref}>
      <div className="flex items-baseline justify-between gap-4">
        <span className="label">Score</span>
        <span className="text-4xl font-semibold tabular-nums tracking-tight sm:text-5xl">
          {shown.toFixed(decimals)}
          <span className="text-2xl text-paper-dim">%</span>
        </span>
      </div>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/[0.08]" aria-hidden="true">
        <motion.div
          className="h-full origin-left rounded-full bg-signal"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: value / 100 } : {}}
          transition={{ duration: 1.6, ease: EASE }}
        />
      </div>
      <span className="sr-only">{value} percent</span>
    </div>
  );
}

function SchoolCard({ item, delay }) {
  return (
    <Reveal delay={delay} className="relative overflow-hidden rounded-[28px] border border-white/10 bg-ink-800">
      <div className="pointer-events-none absolute -bottom-[0.2em] -right-[0.05em] select-none text-[clamp(4rem,10vw,8rem)] font-semibold leading-none tracking-tighter text-outline" aria-hidden="true">
        {item.end.slice(2)}
      </div>
      <div className="relative flex h-full flex-col gap-10 p-8 sm:p-10">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="chip border-signal/40 text-signal">
              {item.start} — {item.end}
            </span>
            {item.board && <span className="chip">{item.board}</span>}
          </div>
          <h3 className="mt-6 text-[clamp(1.8rem,3.5vw,2.8rem)] font-semibold leading-[0.95] tracking-tight">
            <MaskText text={item.level} className="block" />
          </h3>
          <p className="mt-3 font-serif text-[clamp(1.25rem,2vw,1.6rem)] italic leading-tight text-paper-dim">
            <MaskText text={item.school} delay={0.15} />
          </p>
        </div>
        <div className="mt-auto max-w-sm">
          <ScoreBar value={item.percentage} />
        </div>
      </div>
    </Reveal>
  );
}

export default function Education() {
  return (
    <section id="education" className="relative border-t border-white/10 py-28 sm:py-32" aria-labelledby="education-title">
      <div className="shell">
        <SectionLabel index="05">Education</SectionLabel>

        <div className="relative mt-6 overflow-hidden rounded-[28px] border border-white/10 bg-ink-800">
          {/* Oversized outlined years as backdrop */}
          <div className="pointer-events-none absolute -bottom-[0.18em] left-[38%] select-none text-[clamp(5rem,18vw,16rem)] font-semibold leading-none tracking-tighter text-outline" aria-hidden="true">
            {education.start.slice(2)}—{education.end.slice(2)}
          </div>

          <div className="relative grid gap-12 p-8 sm:p-12 lg:grid-cols-12 lg:items-center lg:p-16">
            <div className="lg:col-span-8">
              <Reveal className="flex flex-wrap items-center gap-3">
                <span className="chip border-signal/40 text-signal">
                  {education.start} — {education.end}
                </span>
                <span className="chip">Undergraduate</span>
              </Reveal>
              <h2 id="education-title" className="mt-8 text-[clamp(2.2rem,5vw,4.5rem)] font-semibold leading-[0.95] tracking-tight">
                <MaskText text={education.degree} className="block" />
              </h2>
              <p className="mt-4 font-serif text-[clamp(1.6rem,3vw,2.6rem)] italic leading-tight text-paper-dim">
                <MaskText text={education.school} delay={0.15} />
              </p>
            </div>
            <Reveal delay={0.2} className="flex justify-start lg:col-span-4 lg:justify-end">
              <CgpaRing value={education.cgpa} scale={education.scale} />
            </Reveal>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {schooling.map((item, i) => (
            <SchoolCard key={item.level} item={item} delay={i * 0.12} />
          ))}
        </div>

      </div>
    </section>
  );
}
