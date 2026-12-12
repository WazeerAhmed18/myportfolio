"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { clientWork, experience, projects, skillGroups } from "@/data/portfolio";
import { tech } from "@/data/tech";
import SectionHeader from "./ui/SectionHeader";
import { Reveal, EASE } from "./ui/Reveal";
import TechIcon from "./ui/TechIcon";

/** Where each technology shows up across roles, products and personal projects. */
function buildUsage() {
  const usage = {};
  const add = (id, entry) => (usage[id] ||= []).push(entry);
  experience.forEach((j) => j.stack.forEach((id) => add(id, { kind: "Role", name: j.company, detail: j.role })));
  clientWork.forEach((w) => w.stack.forEach((id) => add(id, { kind: "Product", name: w.title, detail: w.company })));
  projects.forEach((p) => p.stack.forEach((id) => add(id, { kind: "Project", name: p.title, detail: p.kind })));
  return usage;
}

const groupOf = Object.fromEntries(skillGroups.flatMap((g) => g.skills.map((id) => [id, g.label])));

function Inspector({ id, usage }) {
  const t = tech[id];
  const items = usage[id] || [];
  return (
    <div className="rounded-[24px] border border-line bg-surface p-6 shadow-soft" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3, ease: EASE }}>
          <div className="flex items-center gap-4">
            <span className="grid h-14 w-14 place-items-center rounded-2xl border border-line bg-bg">
              <TechIcon id={id} size={28} colored title={false} />
            </span>
            <div>
              <p className="label">{groupOf[id]}</p>
              <p className="mt-1 text-xl font-semibold tracking-tight">{t.name}</p>
            </div>
          </div>

          <p className="label mt-6">{items.length ? `Used in ${items.length} place${items.length > 1 ? "s" : ""}` : "In my toolkit"}</p>
          {items.length ? (
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {items.map((u) => (
                <li key={`${u.kind}-${u.name}`} className="flex items-center justify-between gap-3 py-2.5 text-[14px]">
                  <span className="min-w-0">
                    <span className="block truncate font-medium">{u.name}</span>
                    <span className="block truncate text-[12px] text-muted">{u.detail}</span>
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                      u.kind === "Role" ? "bg-accent/10 text-accent" : u.kind === "Product" ? "bg-warm/10 text-warm" : "bg-raised text-muted"
                    }`}
                  >
                    {u.kind}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-[14px] leading-relaxed text-muted">Part of my day-to-day toolkit, not tied to a specific role or project listed here.</p>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function Skills() {
  const usage = useMemo(buildUsage, []);
  const [selected, setSelected] = useState("react");

  return (
    <section id="skills" className="relative border-t border-line py-20 sm:py-28" aria-labelledby="skills-title">
      <div className="shell">
        <SectionHeader
          index="03"
          kicker="Skills"
          id="skills-title"
          title="A full-stack toolkit,"
          accent="with receipts."
          intro="Every tool below is mapped to where I've used it. Hover or tap a technology to see the roles, products and projects behind it."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 space-y-3 lg:col-span-8">
            {skillGroups.map((g, gi) => (
              <Reveal key={g.id} delay={gi * 0.06} className="grid gap-3 rounded-2xl border border-line bg-surface p-4 sm:grid-cols-[140px_1fr] sm:items-center sm:p-5">
                <div className="flex items-baseline gap-2 sm:block">
                  <h3 className="font-medium tracking-tight">{g.label}</h3>
                  <p className="font-mono text-[11px] text-subtle sm:mt-1">{String(g.skills.length).padStart(2, "0")} tools</p>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {g.skills.map((id) => {
                    const isSel = selected === id;
                    const count = usage[id]?.length || 0;
                    return (
                      <li key={id}>
                        <button
                          type="button"
                          onClick={() => setSelected(id)}
                          onPointerEnter={(e) => e.pointerType === "mouse" && setSelected(id)}
                          onFocus={() => setSelected(id)}
                          aria-pressed={isSel}
                          className={`group relative flex items-center gap-2 rounded-xl border px-3 py-2 text-[13px] transition-all duration-300 ${
                            isSel ? "border-accent bg-accent/[0.07] text-fg shadow-soft" : "border-line bg-bg text-muted hover:border-fg/30 hover:text-fg"
                          }`}
                        >
                          <span className={`transition-[filter,opacity] duration-300 ${isSel ? "" : "opacity-80 grayscale group-hover:opacity-100 group-hover:grayscale-0"}`}>
                            <TechIcon id={id} size={16} colored title={false} />
                          </span>
                          {tech[id].name}
                          {count > 0 && (
                            <span className={`ml-0.5 rounded-md px-1 font-mono text-[10px] ${isSel ? "bg-accent text-on-accent" : "bg-raised text-subtle"}`} aria-label={`used in ${count}`}>
                              {count}
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            ))}
          </div>

          <div className="min-w-0 lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <Inspector id={selected} usage={usage} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
