"use client";
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { projects, clientWork } from "@/data/portfolio";
import { tech } from "@/data/tech";
import netImg from "@/assets/net.png";
import nostraImg from "@/assets/web.jpg";
import SectionLabel from "./ui/SectionLabel";
import { MaskText, Reveal, EASE } from "./ui/Reveal";
import TechIcon from "./ui/TechIcon";

const images = { net: netImg, nostra: nostraImg };

function ExternalArrow() {
  return (
    <svg viewBox="0 0 12 12" className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M3 9l6-6M4 3h5v5" />
    </svg>
  );
}

/** Browser-framed preview that tilts toward the pointer. */
function Preview({ project }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 150, damping: 18 });
  const sry = useSpring(ry, { stiffness: 150, damping: 18 });
  const imgX = useTransform(sry, (v) => v * -1.2);
  const imgY = useTransform(srx, (v) => v * 1.2);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <a
      href={project.live}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="Visit"
      aria-label={`Open the ${project.title} live demo`}
      className="block [perspective:1200px]"
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      <motion.div
        style={{ rotateX: srx, rotateY: sry }}
        className="group relative overflow-hidden rounded-2xl border border-white/10 bg-ink-800 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]"
      >
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="ml-3 truncate rounded-full bg-white/5 px-3 py-1 font-mono text-[10px] text-paper-mute">
            {project.live.replace(/^https?:\/\//, "")}
          </span>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden">
          <motion.div style={{ x: imgX, y: imgY }} className="absolute inset-[-4%]">
            <Image
              src={images[project.image]}
              alt={`${project.title} screenshot`}
              fill
              sizes="(min-width: 1024px) 55vw, 95vw"
              placeholder="blur"
              className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-30" />
        </div>
      </motion.div>
    </a>
  );
}

function FeaturedProject({ project, index }) {
  const flip = index % 2 === 1;
  return (
    <article className="grid items-center gap-10 border-t border-white/10 py-16 lg:grid-cols-12 lg:gap-16 lg:py-24">
      <motion.div
        className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}
        initial={{ opacity: 0, y: 60, clipPath: "inset(12% 6% 0% 6% round 16px)" }}
        whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0% round 16px)" }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.2, ease: EASE }}
      >
        <Preview project={project} />
      </motion.div>

      <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <Reveal className="flex items-center gap-4">
          <span className="font-mono text-xs text-signal">{String(index + 1).padStart(2, "0")}</span>
          <span className="label">{project.kind}</span>
        </Reveal>
        <h3 className="mt-5 text-5xl font-semibold tracking-tight sm:text-6xl">
          <MaskText text={project.title} />
        </h3>
        <Reveal delay={0.1} className="mt-5 max-w-md text-lg leading-relaxed text-paper-dim">
          {project.description}
        </Reveal>
        <Reveal delay={0.15}>
          <ul className="mt-7 flex flex-wrap items-center gap-2" aria-label="Built with">
            {project.stack.map((id) => (
              <li key={id} className="chip">
                <TechIcon id={id} size={13} colored title={false} />
                {tech[id].name}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.2} className="mt-9 flex flex-wrap gap-3">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-sm font-medium text-ink transition-colors duration-300 hover:bg-signal"
          >
            Live demo <ExternalArrow />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-medium transition-colors duration-300 hover:border-signal hover:text-signal"
          >
            <TechIcon id="github" size={15} title={false} /> Source <ExternalArrow />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </Reveal>
      </div>
    </article>
  );
}

/* ---------- Illustrative visuals for private client work ---------- */
function VoiceVisual() {
  return (
    <div className="flex h-full flex-col justify-between p-5">
      <div className="flex items-center gap-2 font-mono text-[10px] uppercase text-paper-dim">
        <span className="h-2 w-2 rounded-full bg-signal" /> agent · connected
      </div>
      <div className="flex h-20 items-center justify-center gap-1">
        {Array.from({ length: 28 }).map((_, i) => (
          <span
            key={i}
            className="w-1 rounded-full bg-signal"
            style={{ height: `${20 + Math.abs(Math.sin(i * 0.7)) * 70}%`, opacity: 0.35 + Math.abs(Math.cos(i * 0.4)) * 0.65 }}
          />
        ))}
      </div>
      <div className="space-y-2">
        <div className="h-2 w-3/4 rounded-full bg-white/15" />
        <div className="ml-auto h-2 w-1/2 rounded-full bg-signal/40" />
      </div>
    </div>
  );
}

function CalendarVisual() {
  const blocks = { 2: "bg-signal/70", 8: "bg-[#61DAFB]/60", 9: "bg-[#61DAFB]/60", 15: "bg-signal/40", 19: "bg-white/40", 24: "bg-signal/70", 26: "bg-[#61DAFB]/60" };
  return (
    <div className="flex h-full flex-col p-5">
      <div className="mb-3 grid grid-cols-7 gap-1 font-mono text-[9px] uppercase text-paper-mute">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
          <span key={i} className="text-center">{d}</span>
        ))}
      </div>
      <div className="grid flex-1 grid-cols-7 grid-rows-4 gap-1">
        {Array.from({ length: 28 }).map((_, i) => (
          <span key={i} className={`rounded-md ${blocks[i] || "bg-white/[0.06]"}`} />
        ))}
      </div>
    </div>
  );
}

function MarketVisual() {
  return (
    <div className="flex h-full flex-col justify-between p-5">
      <div className="flex gap-2 font-mono text-[10px] uppercase">
        <span className="rounded-full bg-[#E8C468]/20 px-2 py-0.5 text-[#E8C468]">Gold</span>
        <span className="rounded-full bg-white/10 px-2 py-0.5 text-paper-dim">Silver</span>
      </div>
      <svg viewBox="0 0 200 80" className="w-full" aria-hidden="true">
        <path d="M0 60 L20 52 L40 56 L60 40 L80 44 L100 30 L120 34 L140 20 L160 26 L180 12 L200 16" fill="none" stroke="#E8C468" strokeWidth="2" />
        <path d="M0 60 L20 52 L40 56 L60 40 L80 44 L100 30 L120 34 L140 20 L160 26 L180 12 L200 16 L200 80 L0 80Z" fill="#E8C468" opacity="0.1" />
      </svg>
      <div className="flex gap-2">
        <span className="h-7 flex-1 rounded-md bg-signal/80" />
        <span className="h-7 flex-1 rounded-md border border-white/20" />
      </div>
    </div>
  );
}

const visuals = { voice: VoiceVisual, calendar: CalendarVisual, market: MarketVisual };

function ClientWork() {
  const [hovered, setHovered] = useState(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 24 });
  const sy = useSpring(y, { stiffness: 200, damping: 24 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  const Visual = hovered !== null ? visuals[clientWork[hovered].visual] : null;

  return (
    <div className="mt-28">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Client &amp; product work <span className="font-serif font-normal italic text-paper-dim">— in production</span>
        </h3>
        <p className="label max-w-xs sm:text-right">Private codebases · visuals are illustrative</p>
      </div>

      <ul className="relative mt-10 border-t border-white/10" onPointerMove={onMove} onPointerLeave={() => setHovered(null)}>
        {/* Cursor-following preview (desktop) */}
        <AnimatePresence>
          {Visual && (
            <motion.div
              className="pointer-events-none absolute left-0 top-0 z-20 hidden h-48 w-72 overflow-hidden rounded-2xl border border-white/15 bg-ink-700 shadow-2xl lg:block"
              style={{ x: sx, y: sy, translateX: "-50%", translateY: "-115%" }}
              initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.35, ease: EASE }}
              aria-hidden="true"
            >
              <AnimatePresence mode="wait">
                <motion.div key={hovered} className="h-full" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
                  <Visual />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {clientWork.map((item, i) => {
          const V = visuals[item.visual];
          return (
            <motion.li
              key={item.title}
              onPointerEnter={() => setHovered(i)}
              className="group relative grid gap-4 border-b border-white/10 py-8 transition-colors duration-500 hover:bg-white/[0.02] sm:grid-cols-12 sm:items-center lg:px-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE, delay: i * 0.08 }}
            >
              <span className="font-mono text-xs text-paper-mute sm:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <div className="sm:col-span-6">
                <h4 className="text-2xl font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-3 sm:text-3xl">{item.title}</h4>
                <p className="mt-2 text-paper-dim">{item.description}</p>
              </div>
              <span className="label sm:col-span-2">{item.company}</span>
              <ul className="flex gap-3 text-paper-mute sm:col-span-3 sm:justify-end" aria-label="Built with">
                {item.stack.map((id) => (
                  <li key={id} className="transition-colors duration-300 group-hover:text-paper" title={tech[id].name}>
                    <TechIcon id={id} size={20} />
                  </li>
                ))}
              </ul>
              {/* Inline visual on touch/smaller screens */}
              <div className="h-40 overflow-hidden rounded-xl border border-white/10 bg-ink-700 sm:col-span-12 lg:hidden" aria-hidden="true">
                <V />
              </div>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="work" className="relative border-t border-white/10 py-28 sm:py-40" aria-labelledby="work-title">
      <div className="shell">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <SectionLabel index="04">Selected work</SectionLabel>
            <h2 id="work-title" className="mt-8 text-display font-semibold">
              <MaskText text="Things I've" className="block" />
              <MaskText text="designed & shipped" className="block font-serif font-normal italic text-paper/90" delay={0.15} />
            </h2>
          </div>
          <p className="max-w-sm text-paper-dim">Personal builds you can open and inspect, followed by the production products I've worked on with my teams.</p>
        </div>

        <div className="mt-20">
          {projects.map((p, i) => (
            <FeaturedProject key={p.title} project={p} index={i} />
          ))}
        </div>

        <ClientWork />
      </div>
    </section>
  );
}
