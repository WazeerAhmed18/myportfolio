"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { experience } from "@/data/portfolio";
import SectionHeader from "./ui/SectionHeader";
import { Reveal, EASE } from "./ui/Reveal";
import { TechChip } from "./ui/TechIcon";

function RoleTab({ job, index, selected, onSelect, onKeyDown, tabRef }) {
  return (
    <button
      ref={tabRef}
      role="tab"
      type="button"
      id={`role-tab-${index}`}
      aria-selected={selected}
      aria-controls={`role-panel-${index}`}
      tabIndex={selected ? 0 : -1}
      onClick={onSelect}
      onKeyDown={onKeyDown}
      className={`group relative flex w-full shrink-0 items-start gap-4 rounded-xl px-4 py-4 text-left transition-colors duration-300 lg:pl-10 ${
        selected ? "bg-surface shadow-soft" : "hover:bg-surface/60"
      }`}
    >
      {/* Timeline node (desktop) */}
      <span className="absolute left-[15px] top-[22px] hidden lg:block" aria-hidden="true">
        <span className={`block h-2.5 w-2.5 rounded-full border-2 transition-colors duration-300 ${selected ? "border-accent bg-accent" : "border-subtle bg-bg group-hover:border-fg"}`} />
        {index === 0 && <span className="absolute inset-0 animate-pulse-dot rounded-full" />}
      </span>
      <span className="min-w-0">
        <span className={`label block ${selected ? "!text-accent" : ""}`}>{job.period}</span>
        <span className={`mt-1 block whitespace-nowrap font-medium tracking-tight transition-colors ${selected ? "text-fg" : "text-muted group-hover:text-fg"}`}>{job.company}</span>
        <span className="mt-0.5 hidden text-[13px] text-muted lg:block">{job.role}</span>
      </span>
    </button>
  );
}

function RolePanel({ job, index }) {
  return (
    <motion.div
      key={job.company}
      role="tabpanel"
      id={`role-panel-${index}`}
      aria-labelledby={`role-tab-${index}`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.45, ease: EASE }}
      className="rounded-[24px] border border-line bg-surface p-6 shadow-soft sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-[clamp(1.4rem,2.4vw,1.85rem)] font-semibold tracking-tight">
            {job.role} <span className="font-serif font-normal italic text-accent">@ {job.company}</span>
          </h3>
          <p className="mt-1.5 text-[14px] text-muted">
            {job.period} · {job.location}
          </p>
        </div>
        <span className="chip">{job.domain}</span>
      </div>

      <p className="mt-6 max-w-2xl text-lead">{job.summary}</p>

      <h4 className="label mt-8">What I engineered</h4>
      <ol className="mt-4 grid gap-3 md:grid-cols-2">
        {job.highlights.map((h, i) => (
          <motion.li
            key={h}
            className="flex gap-3 rounded-xl border border-line bg-bg p-4 text-[14px] leading-relaxed text-muted"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.08 + i * 0.05 }}
          >
            <span className="mt-0.5 font-mono text-[11px] text-accent">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-fg/85">{h}</span>
          </motion.li>
        ))}
      </ol>

      <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-line pt-6">
        <span className="label mr-2">Stack</span>
        {job.stack.map((id) => (
          <TechChip key={id} id={id} />
        ))}
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);

  const onKeyDown = (e) => {
    const n = experience.length;
    let next = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (active + 1) % n;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (active - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="experience" className="relative border-t border-line bg-raised/50 py-20 sm:py-28" aria-labelledby="experience-title">
      <div className="shell">
        <SectionHeader
          index="02"
          kicker="Experience"
          id="experience-title"
          title="Three teams, three hard problems."
          accent="Same habit: ship it, then make it better."
          intro="A precious-metals platform, clinical scheduling and billing, and real-time AI voice agents. Pick a role to see what I actually built there."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-10">
          <Reveal className="min-w-0 lg:col-span-4">
            <div className="relative">
              {/* Timeline rail (desktop) */}
              <div className="absolute bottom-6 left-[19px] top-6 hidden w-px bg-line lg:block" aria-hidden="true">
                <motion.div
                  className="w-full origin-top bg-accent"
                  animate={{ height: `${(active / Math.max(1, experience.length - 1)) * 100}%` }}
                  transition={{ duration: 0.6, ease: EASE }}
                />
              </div>
              <div role="tablist" aria-label="Roles" aria-orientation="vertical" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0 lg:flex-col lg:gap-1 lg:overflow-visible">
                {experience.map((job, i) => (
                  <div key={job.company} className="min-w-[44%] sm:min-w-0 sm:flex-1 lg:flex-none">
                    <RoleTab job={job} index={i} selected={active === i} onSelect={() => setActive(i)} onKeyDown={onKeyDown} tabRef={(el) => (tabs.current[i] = el)} />
                  </div>
                ))}
              </div>
              <p className="mt-6 hidden text-[13px] text-muted lg:block lg:pl-10">
                Most recent first · use <kbd className="kbd">↑</kbd> <kbd className="kbd">↓</kbd> to step through
              </p>
            </div>
          </Reveal>

          <div className="min-w-0 lg:col-span-8">
            <AnimatePresence mode="wait" initial={false}>
              <RolePanel key={active} job={experience[active]} index={active} />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
