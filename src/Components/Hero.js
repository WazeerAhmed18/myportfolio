"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { experience, profile } from "@/data/portfolio";
import { tech } from "@/data/tech";
import { EASE } from "./ui/Reveal";
import Magnetic from "./ui/Magnetic";
import TechIcon from "./ui/TechIcon";
import { onAnchorClick } from "./ui/scroll";
import { usePalette, ShortcutHint } from "./CommandPalette";
import VoiceOrb from "./VoiceOrb";
import { useIntroDone } from "./AppShell";

const CORE = ["react", "nextjs", "typescript", "javascript", "nodejs"];

function useLocalTime(timeZone) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
  }, [timeZone]);
  return time;
}

function RotatingTitle({ titles }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % titles.length), 2600);
    return () => clearInterval(id);
  }, [titles.length]);
  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={titles[i]}
          className="col-start-1 row-start-1 whitespace-nowrap"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          {titles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Entrance that waits for the intro curtain to start lifting. */
const rise = (ready, delay) => ({
  initial: { opacity: 0, y: 18 },
  animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
  transition: { duration: 0.9, ease: EASE, delay },
});

function FloatingChip({ id, x, y, className, delay, ready }) {
  return (
    <motion.div style={{ x, y }} className={`absolute z-10 ${className}`} aria-hidden="true">
      <motion.div
        className="flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-[12px] font-medium shadow-soft"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.8, ease: EASE, delay }}
      >
        <TechIcon id={id} size={15} colored title={false} />
        {tech[id].name}
      </motion.div>
    </motion.div>
  );
}

function OrbStage({ mx, my, ready }) {
  const near = { x: useTransform(mx, (v) => v * -18), y: useTransform(my, (v) => v * -18) };
  const far = { x: useTransform(mx, (v) => v * 26), y: useTransform(my, (v) => v * 26) };
  const current = experience[0];

  return (
    <motion.div
      className="relative mx-auto w-full max-w-[440px]"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 1.2, ease: EASE, delay: 0.25 }}
    >
      <div className="relative aspect-square overflow-hidden rounded-[28px] border border-line bg-surface/80 shadow-lift">
        <div className="dot-grid absolute inset-0 opacity-60" aria-hidden="true" />
        {/* Corner registration marks */}
        {["left-3 top-3 border-l border-t", "right-3 top-3 border-r border-t", "bottom-3 left-3 border-b border-l", "bottom-3 right-3 border-b border-r"].map((c) => (
          <span key={c} className={`absolute h-3 w-3 border-fg/30 ${c}`} aria-hidden="true" />
        ))}
        <div className="absolute inset-x-6 top-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-accent" aria-hidden="true" />
            voice-agent.session
          </span>
          <span>live</span>
        </div>
        <div className="absolute inset-0">
          <VoiceOrb />
        </div>
        <div className="absolute inset-x-5 bottom-5 flex items-center gap-3 rounded-xl border border-line bg-bg/80 px-3.5 py-2.5 backdrop-blur-md">
          <TechIcon id="livekit" size={22} colored title={false} />
          <p className="text-[12px] leading-snug text-muted">
            <span className="font-medium text-fg">Now at {current.company}</span> — real-time AI voice agent interfaces.
          </p>
        </div>
      </div>

      <FloatingChip id="react" {...near} className="-left-5 top-[18%] sm:-left-10" delay={0.9} ready={ready} />
      <FloatingChip id="nextjs" {...far} className="-right-3 top-[34%] sm:-right-8" delay={1.0} ready={ready} />
      <FloatingChip id="typescript" {...far} className="-left-4 bottom-[30%] hidden sm:block sm:-left-12" delay={1.1} ready={ready} />
      <FloatingChip id="nodejs" {...near} className="-right-2 bottom-[24%] hidden sm:block sm:-right-6" delay={1.2} ready={ready} />
    </motion.div>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);
  const ready = useIntroDone();
  const time = useLocalTime(profile.timezone);
  const { open: openPalette } = usePalette();
  const current = experience[0];

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 60, damping: 18 });
  const smy = useSpring(my, { stiffness: 60, damping: 18 });

  const onMove = (e) => {
    const el = sectionRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
    mx.set(e.clientX / window.innerWidth - 0.5);
    my.set(e.clientY / window.innerHeight - 0.5);
  };

  const nameChars = profile.name.split("");

  return (
    <section id="top" ref={sectionRef} onPointerMove={onMove} className="relative isolate overflow-hidden pb-14 pt-28 sm:pt-32 lg:pb-20 lg:pt-36">
      <div className="dot-grid fade-hero pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div className="spotlight pointer-events-none absolute inset-0 -z-10 hidden md:block" aria-hidden="true" />

      <div className="shell grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <motion.div {...rise(ready, 0.05)} className="flex flex-wrap items-center gap-2">
            <span className="chip !py-1.5 !pl-2 !pr-3">
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-accent" aria-hidden="true" />
              <span className="text-fg">{current.role}</span>
              <span>@ {current.company}</span>
            </span>
            <span className="chip !py-1.5">
              Chennai, IN {time && <span className="tabular-nums text-fg">{time}</span>}
            </span>
          </motion.div>

          <h1 className="mt-7 text-h1 font-semibold">
            <span className="sr-only">
              {profile.name}, {profile.title}
            </span>
            <span className="block overflow-hidden pb-[0.06em]" aria-hidden="true">
              {nameChars.map((ch, i) => (
                <motion.span
                  key={i}
                  className="inline-block will-change-transform"
                  initial={{ y: "105%" }}
                  animate={{ y: ready ? "0%" : "105%" }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.1 + i * 0.028 }}
                >
                  {ch === " " ? " " : ch}
                </motion.span>
              ))}
            </span>
            <motion.span {...rise(ready, 0.45)} className="mt-1 block font-serif font-normal italic text-accent" aria-hidden="true">
              <RotatingTitle titles={profile.rotatingTitles} />
            </motion.span>
          </h1>

          <motion.p {...rise(ready, 0.55)} className="mt-7 max-w-xl text-lead text-fg">
            {profile.intro}
          </motion.p>
          <motion.p {...rise(ready, 0.62)} className="mt-3 max-w-xl text-muted">
            {profile.summary}
          </motion.p>

          <motion.div {...rise(ready, 0.72)} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic strength={0.25}>
              <a href="#work" onClick={onAnchorClick("work")} className="btn-primary group !px-6 !py-3">
                See my work
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
            </Magnetic>
            <a href={profile.resume} download={profile.resumeFileName} className="btn-ghost !px-6 !py-3">
              Download Resume
            </a>
            <button type="button" onClick={openPalette} className="hidden items-center gap-2 px-2 text-[13px] text-muted transition-colors hover:text-fg md:flex">
              <ShortcutHint /> to navigate
            </button>
          </motion.div>

          <motion.div {...rise(ready, 0.82)} className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-6">
            <span className="label">Core stack</span>
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {CORE.map((id) => (
                <li key={id} className="flex items-center gap-1.5 text-[13px] text-muted">
                  <TechIcon id={id} size={15} colored title={false} />
                  {tech[id].name}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="lg:col-span-5">
          <OrbStage mx={smx} my={smy} ready={ready} />
        </div>
      </div>

      {/* Career at a glance */}
      <motion.div {...rise(ready, 0.95)} className="shell mt-16 lg:mt-20">
        <ol className="grid overflow-hidden rounded-2xl border border-line bg-surface sm:grid-cols-3">
          {experience.map((job, i) => (
            <li key={job.company} className={`${i > 0 ? "border-t border-line sm:border-l sm:border-t-0" : ""}`}>
              <a href="#experience" onClick={onAnchorClick("experience")} className="group flex h-full flex-col gap-1 p-5 transition-colors duration-300 hover:bg-raised">
                <span className="flex items-center justify-between">
                  <span className={`label ${i === 0 ? "!text-accent" : ""}`}>{i === 0 ? "Now" : `Before · ${job.period}`}</span>
                  <span className="text-subtle transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-fg" aria-hidden="true">
                    →
                  </span>
                </span>
                <span className="mt-2 font-medium tracking-tight">{job.company}</span>
                <span className="text-[13px] text-muted">
                  {job.role} · {job.domain}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </motion.div>
    </section>
  );
}
