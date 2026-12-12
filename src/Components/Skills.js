"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { skillGroups } from "@/data/portfolio";
import { tech } from "@/data/tech";
import SectionLabel from "./ui/SectionLabel";
import { MaskText, Reveal, EASE } from "./ui/Reveal";
import TechIcon from "./ui/TechIcon";

const allSkills = skillGroups.flatMap((g) => g.skills.map((id) => ({ id, group: g.id })));

function MarqueeRow({ items, reverse = false, speed = "45s" }) {
  const doubled = [...items, ...items];
  return (
    <div className="marquee-mask marquee-pause overflow-hidden py-3" aria-hidden="true">
      <div className={`flex w-max gap-4 ${reverse ? "animate-marquee-rev" : "animate-marquee"}`} style={{ "--marquee-speed": speed }}>
        {doubled.map((id, i) => (
          <div
            key={`${id}-${i}`}
            className="group flex items-center gap-4 rounded-full border border-white/10 bg-white/[0.02] py-3 pl-3 pr-7 transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.05]"
          >
            <span className="grid h-11 w-11 place-items-center rounded-full bg-ink-700 text-paper/50 transition-colors duration-300 group-hover:text-paper">
              <span className="opacity-70 transition-opacity group-hover:opacity-100" style={{ color: tech[id].color }}>
                <TechIcon id={id} size={22} colored title={false} />
              </span>
            </span>
            <span className="whitespace-nowrap text-xl font-medium tracking-tight text-paper-dim transition-colors group-hover:text-paper sm:text-2xl">
              {tech[id].name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SkillTile({ id, lit, index }) {
  const t = tech[id];
  return (
    <motion.li
      layout
      className="relative"
      animate={{ opacity: lit ? 1 : 0.22, scale: lit ? 1 : 0.94, filter: lit ? "grayscale(0)" : "grayscale(1)" }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      <div style={{ animation: lit ? `skillfloat 6s ease-in-out ${(index % 5) * 0.4}s infinite` : "none" }}>
      <div
        className="group relative flex aspect-square flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-ink-800 transition-transform duration-500 hover:-translate-y-1.5"
      >
        <span
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ boxShadow: `inset 0 0 0 1px ${t.color}66, 0 20px 50px -20px ${t.color}55` }}
          aria-hidden="true"
        />
        <span className="transition-transform duration-500 group-hover:scale-110">
          <TechIcon id={id} size={36} colored={lit} title={false} />
        </span>
        <span className="px-2 text-center font-mono text-[10px] uppercase tracking-wider text-paper-dim sm:text-[11px]">{t.name}</span>
      </div>
      </div>
    </motion.li>
  );
}

export default function Skills() {
  const [active, setActive] = useState("all");
  const tabs = [{ id: "all", label: "Everything", skills: allSkills.map((s) => s.id) }, ...skillGroups];

  return (
    <section id="skills" className="relative overflow-hidden border-t border-white/10 py-28 sm:py-40" aria-labelledby="skills-title">
      <div className="shell">
        <SectionLabel index="03">Skills &amp; toolkit</SectionLabel>
        <h2 id="skills-title" className="mt-8 text-display font-semibold">
          <MaskText text="A toolkit for" className="block" />
          <MaskText text="the whole stack" className="block font-serif font-normal italic text-paper/90" delay={0.15} />
        </h2>
      </div>

      <div className="mt-16 space-y-1">
        <MarqueeRow items={skillGroups[0].skills.concat(skillGroups[1].skills)} speed="55s" />
        <MarqueeRow items={skillGroups[2].skills.concat(skillGroups[3].skills)} reverse speed="50s" />
      </div>

      <div className="shell mt-24 grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="max-w-sm text-paper-dim">
            Pick a layer to see the tools I work with, from the interface down to the database and the pipeline that ships it.
          </p>
          <div role="tablist" aria-label="Skill categories" className="mt-8 flex flex-wrap gap-2 lg:flex-col lg:gap-0">
            {tabs.map((tab) => {
              const selected = active === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls="skills-panel"
                  onClick={() => setActive(tab.id)}
                  onMouseEnter={() => setActive(tab.id)}
                  className={`group relative flex items-center justify-between gap-6 rounded-full border px-4 py-2 text-left transition-colors duration-300 lg:rounded-none lg:border-0 lg:border-b lg:px-0 lg:py-5 ${
                    selected ? "border-signal/50 text-paper lg:border-white/10" : "border-white/10 text-paper-mute hover:text-paper"
                  }`}
                >
                  <span className="flex items-center gap-4">
                    <span className={`hidden font-mono text-xs lg:inline ${selected ? "text-signal" : ""}`}>
                      {String(tab.skills.length).padStart(2, "0")}
                    </span>
                    <span className="text-base font-medium lg:text-3xl lg:tracking-tight">
                      {selected ? <span className="font-serif font-normal italic">{tab.label}</span> : tab.label}
                    </span>
                  </span>
                  {selected && (
                    <motion.span layoutId="skills-arrow" className="hidden text-signal lg:block" aria-hidden="true">
                      →
                    </motion.span>
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="lg:col-span-8">
          <ul id="skills-panel" role="tabpanel" aria-label={tabs.find((t) => t.id === active)?.label} className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5">
            {allSkills.map((s, i) => (
              <SkillTile key={s.id} id={s.id} index={i} lit={active === "all" || active === s.group} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
