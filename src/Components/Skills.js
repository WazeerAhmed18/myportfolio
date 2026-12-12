"use client";
import { Fragment, useRef } from "react";
import { motion } from "framer-motion";
import { skillGroups } from "@/data/portfolio";
import { tech } from "@/data/tech";
import SectionHeader from "./ui/SectionHeader";
import { Reveal, EASE } from "./ui/Reveal";
import TechIcon from "./ui/TechIcon";

/**
 * The toolkit drawn as a system diagram: three stacked layers a request travels
 * through (interface → services → data), with tooling as a rail alongside them.
 */
const LAYERS = [
  { id: "frontend", tag: "Interface layer", color: "#0EA5E9" },
  { id: "backend", tag: "Service layer", color: "#10B981" },
  { id: "database", tag: "Data layer", color: "#F59E0B" },
];
const LINKS = ["HTTP · REST", "SQL"];
const TOOLS = { id: "tools", tag: "Workflow", color: "#8B5CF6" };

const groupById = Object.fromEntries(skillGroups.map((g) => [g.id, g]));
/** Monochrome marks (null brand colour) follow the theme's text colour. */
const brandOf = (id) => tech[id].color || "rgb(var(--fg))";

const list = { hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.12 } } };
const item = {
  hidden: { opacity: 0, y: 10, filter: "blur(4px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5, ease: EASE } },
};

/** Pointer-follow sheen, written straight to CSS vars (no re-render). */
function useSheen() {
  const ref = useRef(null);
  const onPointerMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return { ref, onPointerMove };
}

function Chip({ id }) {
  return (
    <motion.li variants={item} className="stack-chip" style={{ "--brand": brandOf(id) }}>
      <span className="stack-chip-icon">
        <TechIcon id={id} size={16} colored title={false} />
      </span>
      {tech[id].name}
    </motion.li>
  );
}

function Layer({ layer, index }) {
  const group = groupById[layer.id];
  const sheen = useSheen();
  return (
    <Reveal delay={index * 0.08} y={20}>
      <article {...sheen} className="stack-layer" style={{ "--cat": layer.color }} aria-labelledby={`stack-${layer.id}`}>
        <span className="stack-sheen" aria-hidden="true" />
        <header className="relative">
          <p className="stack-tag">
            <span className="stack-node" aria-hidden="true" />
            L{index + 1} · {layer.tag}
          </p>
          <h3 id={`stack-${layer.id}`} className="mt-1.5 text-[1.15rem] font-semibold tracking-tight">
            {group.label}
          </h3>
        </header>
        <motion.ul className={`relative flex flex-wrap gap-2 ${group.skills.length > 6 ? "xl:grid xl:grid-cols-3" : ""}`} variants={list} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}>
          {group.skills.map((id) => (
            <Chip key={id} id={id} />
          ))}
        </motion.ul>
      </article>
    </Reveal>
  );
}

/** The hop between two layers: a gradient wire with a travelling pulse. */
function Link({ label, from, to, delay }) {
  return (
    <div className="stack-link" style={{ "--from": from, "--to": to }} aria-hidden="true">
      <span className="stack-link-wire" />
      <span className="stack-link-pulse" style={{ animationDelay: `${delay}s` }} />
      <span className="stack-link-label">{label}</span>
    </div>
  );
}

function ToolsRail() {
  const group = groupById[TOOLS.id];
  const sheen = useSheen();
  return (
    <Reveal delay={0.2} y={20} className="h-full">
      <article {...sheen} className="stack-rail" style={{ "--cat": TOOLS.color }} aria-labelledby="stack-tools">
        <span className="stack-sheen" aria-hidden="true" />
        <header className="relative">
          <p className="stack-tag">
            <span className="stack-node" aria-hidden="true" />
            {TOOLS.tag} · Every layer
          </p>
          <h3 id="stack-tools" className="mt-1.5 text-[1.15rem] font-semibold tracking-tight">
            {group.label}
          </h3>
        </header>
        <motion.ul
          className="relative mt-4 grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:flex lg:flex-1 lg:flex-col lg:gap-0"
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {group.skills.map((id) => (
            <motion.li key={id} variants={item} className="stack-tool" style={{ "--brand": brandOf(id) }}>
              <span className="stack-chip-icon">
                <TechIcon id={id} size={16} colored title={false} />
              </span>
              <span className="truncate">{tech[id].name}</span>
            </motion.li>
          ))}
        </motion.ul>
      </article>
    </Reveal>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden border-t border-line py-20 sm:py-28" aria-labelledby="skills-title">
      <div className="stack-aura" aria-hidden="true" />
      <div className="shell relative">
        <SectionHeader
          index="03"
          kicker="Skills"
          id="skills-title"
          title="A full-stack toolkit,"
          accent="end to end."
          intro="From the interface down to the data layer — the languages, frameworks and tools I design, build and ship with."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-12 lg:gap-6">
          <div className="flex min-w-0 flex-col lg:col-span-8">
            {LAYERS.map((layer, i) => (
              <Fragment key={layer.id}>
                <Layer layer={layer} index={i} />
                {i < LAYERS.length - 1 && <Link label={LINKS[i]} from={layer.color} to={LAYERS[i + 1].color} delay={i * 1.1} />}
              </Fragment>
            ))}
          </div>
          <div className="min-w-0 lg:col-span-4">
            <ToolsRail />
          </div>
        </div>
      </div>
    </section>
  );
}
