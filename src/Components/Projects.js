"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { projects, clientWork } from "@/data/portfolio";
import netImg from "@/assets/net.png";
import SectionHeader from "./ui/SectionHeader";
import { Reveal, EASE } from "./ui/Reveal";
import { TechChip } from "./ui/TechIcon";
import TechIcon from "./ui/TechIcon";

const images = { net: netImg };

/** Production work first (private, illustrated), then public personal builds (screenshots + links). */
const works = [
  ...clientWork.map((w) => ({ ...w, type: "Production", meta: w.company })),
  ...projects.map((p) => ({ ...p, type: "Personal", meta: p.kind })),
];

function useIsDesktop() {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return desktop;
}

/* ---------- Illustrative, animated visuals for private production work ---------- */
// Rounded so server and client render identical styles (no hydration mismatch).
const BARS = Array.from({ length: 36 }, (_, i) => ({
  h: Math.round(25 + Math.abs(Math.sin(i * 0.55)) * 75),
  o: Math.round((0.35 + Math.abs(Math.cos(i * 0.4)) * 0.65) * 100) / 100,
  delay: Math.round((i % 9) * -12) / 100,
}));

function VoiceVisual() {
  return (
    <div className="flex h-full flex-col justify-between gap-4 p-6 sm:p-8">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted">
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-accent" /> agent · connected
        </span>
        <span>webrtc · livekit</span>
      </div>
      <div className="flex h-24 items-center justify-center gap-[3px] sm:h-32" aria-hidden="true">
        {BARS.map((b, i) => (
          <span key={i} className="w-[4px] origin-center animate-bar rounded-full bg-accent" style={{ height: `${b.h}%`, animationDelay: `${b.delay}s`, opacity: b.o }} />
        ))}
      </div>
      <div className="space-y-2 text-[12px]">
        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="w-fit max-w-[75%] rounded-2xl rounded-bl-sm border border-line bg-bg px-3 py-2 text-muted">
          Caller speaking…
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45 }} className="ml-auto w-fit max-w-[75%] rounded-2xl rounded-br-sm bg-accent px-3 py-2 text-on-accent">
          Agent responding in real time
        </motion.div>
      </div>
    </div>
  );
}

function CalendarVisual() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const blocks = [
    { d: 0, s: 0, l: 2, c: "accent" },
    { d: 1, s: 1, l: 1, c: "fg" },
    { d: 1, s: 3, l: 2, c: "accent" },
    { d: 2, s: 0, l: 1, c: "fg" },
    { d: 2, s: 2, l: 2, c: "warm", conflict: true },
    { d: 3, s: 1, l: 3, c: "accent" },
    { d: 4, s: 0, l: 1, c: "fg" },
    { d: 4, s: 3, l: 2, c: "accent" },
  ];
  const tone = { accent: "bg-accent/15 border-accent/40 text-accent", fg: "bg-fg/[0.06] border-line text-muted", warm: "bg-warm/15 border-warm/50 text-warm" };
  return (
    <div className="flex h-full flex-col p-6 sm:p-8">
      <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted">
        <span>provider schedule</span>
        <span className="text-warm">1 conflict resolved</span>
      </div>
      <div className="grid grid-cols-5 gap-2 font-mono text-[10px] uppercase text-subtle">
        {days.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <div className="relative mt-2 grid flex-1 grid-cols-5 grid-rows-5 gap-2">
        {Array.from({ length: 25 }).map((_, i) => (
          <span key={i} className="rounded-md border border-dashed border-line" style={{ gridColumn: (i % 5) + 1, gridRow: Math.floor(i / 5) + 1 }} />
        ))}
        {blocks.map((b, i) => (
          <motion.span
            key={i}
            className={`rounded-md border px-1.5 py-1 text-[9px] font-medium ${tone[b.c]} ${b.conflict ? "animate-pulse" : ""}`}
            style={{ gridColumn: b.d + 1, gridRow: `${b.s + 1} / span ${b.l}` }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + i * 0.05, duration: 0.4, ease: EASE }}
          >
            {b.conflict ? "rebook" : ""}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

function MarketVisual() {
  const line = "M0 70 L25 62 L50 66 L75 48 L100 52 L125 38 L150 42 L175 26 L200 30 L225 16 L250 20";
  return (
    <div className="flex h-full flex-col justify-between gap-4 p-6 sm:p-8">
      <div className="flex items-center justify-between">
        <div className="flex gap-2 font-mono text-[10px] uppercase">
          <span className="rounded-full bg-[#C9A227]/15 px-2.5 py-1 text-[#A8861A] dark:text-[#E3C15A]">Gold</span>
          <span className="rounded-full bg-raised px-2.5 py-1 text-muted">Silver</span>
          <span className="rounded-full bg-raised px-2.5 py-1 text-muted">Platinum</span>
        </div>
        <span className="font-mono text-[10px] uppercase text-muted">ssr · ssg</span>
      </div>
      <svg viewBox="0 0 250 90" className="w-full" aria-hidden="true">
        {[20, 45, 70].map((y) => (
          <line key={y} x1="0" x2="250" y1={y} y2={y} className="stroke-line" strokeDasharray="2 4" />
        ))}
        <motion.path d={`${line} L250 90 L0 90Z`} fill="#C9A227" initial={{ opacity: 0 }} animate={{ opacity: 0.12 }} transition={{ delay: 0.6, duration: 0.8 }} />
        <motion.path d={line} fill="none" stroke="#C9A227" strokeWidth="2.2" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, ease: EASE }} />
        <motion.circle cx="250" cy="20" r="4" fill="#C9A227" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.3 }} />
      </svg>
      <div className="flex gap-2">
        <span className="flex h-9 flex-1 items-center justify-center rounded-lg bg-fg text-[12px] font-medium text-bg">Buy</span>
        <span className="flex h-9 flex-1 items-center justify-center rounded-lg border border-line text-[12px] font-medium">Sell</span>
      </div>
    </div>
  );
}

const visuals = { voice: VoiceVisual, calendar: CalendarVisual, market: MarketVisual };

/** Framed preview: app-window chrome around an animated visual or a screenshot that tilts toward the pointer. */
function Stage({ work }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 150, damping: 18 });
  const sry = useSpring(ry, { stiffness: 150, damping: 18 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 6);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 6);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };
  const Visual = work.visual ? visuals[work.visual] : null;
  const url = work.live ? work.live.replace(/^https?:\/\//, "").replace(/\/$/, "") : `${work.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.internal`;

  return (
    <div className="[perspective:1400px]" onPointerMove={onMove} onPointerLeave={reset}>
      <motion.div style={{ rotateX: srx, rotateY: sry }} className="overflow-hidden rounded-2xl border border-line bg-surface shadow-lift">
        <div className="flex items-center gap-1.5 border-b border-line bg-raised/60 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          <span className="ml-3 flex min-w-0 items-center gap-1.5 truncate rounded-md bg-bg px-2.5 py-1 font-mono text-[10px] text-muted">
            {!work.live && (
              <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                <rect x="2.5" y="5.5" width="7" height="5" rx="1" />
                <path d="M4 5.5V4a2 2 0 0 1 4 0v1.5" />
              </svg>
            )}
            <span className="truncate">{url}</span>
          </span>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden bg-surface">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={work.title} className="absolute inset-0" initial={{ opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}>
              {Visual ? (
                <>
                  <div className="dot-grid absolute inset-0 opacity-70" aria-hidden="true" />
                  <div className="relative h-full">
                    <Visual />
                  </div>
                </>
              ) : (
                <Image src={images[work.image]} alt={`${work.title} screenshot`} fill sizes="(min-width: 1024px) 58vw, 92vw" placeholder="blur" className="object-cover object-top" />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

function Details({ work }) {
  return (
    <div className="mt-6">
      <p className="max-w-2xl leading-relaxed text-muted">{work.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {work.stack.map((id) => (
          <TechChip key={id} id={id} />
        ))}
      </div>
      {work.live ? (
        <div className="mt-6 flex flex-wrap gap-2">
          <a href={work.live} target="_blank" rel="noopener noreferrer" className="btn-primary group">
            Live demo <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a href={work.repo} target="_blank" rel="noopener noreferrer" className="btn-ghost group">
            <TechIcon id="github" size={14} title={false} /> Source
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      ) : (
        <p className="mt-6 flex items-center gap-2 font-mono text-[11px] text-subtle">
          <span className="h-1 w-1 rounded-full bg-warm" aria-hidden="true" />
          Private codebase — the visual is an illustration of the product, not a screenshot.
        </p>
      )}
    </div>
  );
}

function WorkRow({ work, index, selected, onSelect, children }) {
  return (
    <li className="border-b border-line">
      <button
        type="button"
        onClick={onSelect}
        onPointerEnter={(e) => e.pointerType === "mouse" && onSelect()}
        aria-expanded={selected}
        className="group grid w-full grid-cols-[2.25rem_1fr_auto] items-center gap-3 py-5 text-left lg:py-7 xl:py-8"
      >
        <span className={`font-mono text-[11px] transition-colors ${selected ? "text-accent" : "text-subtle"}`}>{String(index + 1).padStart(2, "0")}</span>
        <span className="min-w-0">
          <span className={`block truncate text-h3 font-medium transition-[color,transform] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${selected ? "translate-x-1 text-fg" : "text-muted group-hover:text-fg"}`}>
            {work.title}
          </span>
          <span className="mt-0.5 block truncate text-[13px] text-subtle">{work.meta}</span>
        </span>
        <span
          className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
            work.type === "Production" ? "bg-warm/10 text-warm" : "bg-accent/10 text-accent"
          }`}
        >
          {work.type}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {children && selected && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: EASE }} className="overflow-hidden">
            <div className="pb-8">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function Projects() {
  const [active, setActive] = useState(0);
  const desktop = useIsDesktop();
  const work = works[active];

  return (
    <section id="work" className="relative border-t border-line bg-raised/50 py-20 sm:py-28" aria-labelledby="work-title">
      <div className="shell">
        <SectionHeader
          index="04"
          kicker="Selected work"
          id="work-title"
          title="Products in production,"
          accent="builds you can open."
          intro="Client products I've engineered with my teams (private codebases, illustrated), followed by a personal project with a live demo and source."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <Reveal className="min-w-0 lg:col-span-5">
            <ul className="border-t border-line">
              {works.map((w, i) => (
                <WorkRow key={w.title} work={w} index={i} selected={active === i} onSelect={() => setActive(i)}>
                  {!desktop && (
                    <>
                      <Stage work={w} />
                      <Details work={w} />
                    </>
                  )}
                </WorkRow>
              ))}
            </ul>
            <p className="mt-5 hidden font-mono text-[11px] text-subtle lg:block">Hover a row to preview →</p>
          </Reveal>

          {desktop && (
            <Reveal delay={0.1} className="min-w-0 lg:col-span-7">
              <div className="sticky top-24">
                <Stage work={work} />
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={work.title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: EASE }}>
                    <Details work={work} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
