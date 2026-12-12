"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { profile } from "@/data/portfolio";
import { useIntroDone } from "./AppShell";
import { EASE } from "./ui/Reveal";
import Magnetic from "./ui/Magnetic";
import VoiceOrb from "./VoiceOrb";

function NameLine({ text, ready, delay, className }) {
  return (
    <span className={`flex overflow-hidden ${className}`} aria-hidden="true">
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block will-change-transform"
          initial={{ y: "105%" }}
          animate={{ y: ready ? "0%" : "105%" }}
          transition={{ duration: 1.1, ease: EASE, delay: delay + i * 0.045 }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

function RotatingTitle({ titles }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % titles.length), 2800);
    return () => clearInterval(id);
  }, [titles.length]);

  return (
    <span className="relative inline-flex h-[1.25em] overflow-hidden align-bottom" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={titles[i]}
          className="inline-block whitespace-nowrap text-signal"
          initial={{ y: "105%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-105%" }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          {titles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Arrow({ className = "" }) {
  return (
    <svg viewBox="0 0 16 16" className={`h-4 w-4 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

export default function Hero() {
  const ready = useIntroDone();
  const { scrollY } = useScroll();
  const nameY = useTransform(scrollY, [0, 800], [0, -120]);
  const orbY = useTransform(scrollY, [0, 800], [0, 160]);
  const fade = useTransform(scrollY, [0, 600], [1, 0.2]);

  // Floating cards drift against the pointer for depth.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const cardX = useTransform(sx, (v) => v * -24);
  const cardY = useTransform(sy, (v) => v * -24);
  const card2X = useTransform(sx, (v) => v * 32);
  const card2Y = useTransform(sy, (v) => v * 32);

  const onMove = (e) => {
    mx.set(e.clientX / window.innerWidth - 0.5);
    my.set(e.clientY / window.innerHeight - 0.5);
  };

  const fadeUp = (delay) => ({
    initial: { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    transition: { duration: 1, ease: EASE, delay },
  });

  return (
    <section id="top" onPointerMove={onMove} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-28 sm:pt-32">
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      {/* Orb */}
      <div className="pointer-events-none absolute -right-[45%] top-[4%] -z-10 aspect-square w-[115vw] opacity-35 sm:-right-[18%] sm:top-[10%] sm:w-[80vw] sm:opacity-50 lg:-right-[4%] lg:top-[8%] lg:w-[min(62vw,900px)] lg:opacity-100">
        <motion.div
          style={{ y: orbY }}
          className="h-full w-full"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={ready ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.6, ease: EASE, delay: 0.3 }}
        >
          <VoiceOrb />
        </motion.div>
      </div>

      <div className="shell flex flex-1 flex-col">
        <motion.div className="flex items-center justify-between" {...fadeUp(0.1)}>
          <span className="label">Portfolio ©{new Date().getFullYear()}</span>
          <span className="label hidden sm:block">{profile.location}</span>
        </motion.div>

        <motion.h1 style={{ y: nameY, opacity: fade }} className="mt-10 select-none sm:mt-14" aria-label={`${profile.name}, ${profile.title}`}>
          <NameLine text={profile.firstName} ready={ready} delay={0.05} className="text-[19vw] font-semibold leading-[0.86] tracking-[-0.045em] sm:text-mega" />
          <NameLine
            text={profile.lastName}
            ready={ready}
            delay={0.25}
            className="pl-[8vw] font-serif text-[19vw] leading-[0.86] tracking-[-0.045em] sm:text-mega font-normal italic text-paper/90 lg:pl-[14vw]"
          />
        </motion.h1>

        <div className="mt-8 grid flex-1 gap-10 pb-12 lg:mt-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6 xl:col-span-5">
            <motion.p className="text-2xl font-medium tracking-tight sm:text-3xl" {...fadeUp(0.6)}>
              <RotatingTitle titles={profile.rotatingTitles} />
            </motion.p>
            <motion.p className="mt-5 max-w-xl text-lg leading-relaxed text-paper sm:text-xl" {...fadeUp(0.7)}>
              {profile.intro}
            </motion.p>
            <motion.p className="mt-4 max-w-xl text-base leading-relaxed text-paper-dim" {...fadeUp(0.8)}>
              {profile.summary}
            </motion.p>

            <motion.div className="mt-9 flex flex-wrap items-center gap-3" {...fadeUp(0.95)}>
              <Magnetic>
                <a
                  href="#work"
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-signal px-6 py-3.5 text-sm font-medium text-ink"
                >
                  <span className="absolute inset-0 translate-y-full rounded-full bg-paper transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0" />
                  <span className="relative">View projects</span>
                  <Arrow className="relative transition-transform duration-500 group-hover:translate-x-1" />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-ink"
                >
                  Contact me
                </a>
              </Magnetic>
              <a
                href={profile.resume}
                download={profile.resumeFileName}
                className="group inline-flex items-center gap-2 px-3 py-3.5 text-sm text-paper-dim transition-colors hover:text-signal"
              >
                <span className="relative grid h-7 w-7 place-items-center overflow-hidden rounded-full border border-white/20 group-hover:border-signal">
                  <span className="transition-transform duration-500 group-hover:translate-y-7">↓</span>
                  <span className="absolute -translate-y-7 transition-transform duration-500 group-hover:translate-y-0">↓</span>
                </span>
                Download résumé
              </a>
            </motion.div>
          </div>

          {/* Floating context cards (desktop) */}
          <div className="relative hidden h-full min-h-[260px] lg:col-span-6 lg:col-start-7 lg:block xl:col-span-7 xl:col-start-6">
            <motion.div style={{ x: cardX, y: cardY }} className="absolute right-[44%] top-4" {...fadeUp(1.2)}>
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-800/80 px-4 py-3 font-mono text-[11px] text-paper-dim shadow-2xl backdrop-blur-md">
                <span className="h-2 w-2 animate-pulse-dot rounded-full bg-signal" aria-hidden="true" />
                <span>
                  <span className="text-paper">voice-agent</span> · session live
                </span>
              </div>
            </motion.div>
            <motion.div style={{ x: card2X, y: card2Y }} className="absolute bottom-0 right-2" {...fadeUp(1.35)}>
              <pre className="rounded-2xl border border-white/10 bg-ink-800/85 p-5 font-mono text-[12px] leading-6 text-paper-dim shadow-2xl backdrop-blur-md">
                <code>
                  <span className="text-paper-mute">{"// wazeer.ts"}</span>
                  {"\n"}
                  <span className="text-signal">export const</span> <span className="text-paper">dev</span> = {"{"}
                  {"\n"}  front: [<span className="text-[#61DAFB]">&quot;React&quot;</span>, <span className="text-paper">&quot;Next.js&quot;</span>],
                  {"\n"}  back: [<span className="text-[#5FA04E]">&quot;Node&quot;</span>, <span className="text-paper">&quot;Express&quot;</span>],
                  {"\n"}  realtime: <span className="text-[#1FD5F9]">&quot;LiveKit&quot;</span>,
                  {"\n"}{"}"};
                </code>
              </pre>
            </motion.div>
          </div>
        </div>

        <motion.div className="flex items-center justify-between border-t border-white/10 py-5" {...fadeUp(1.1)}>
          <a href="#about" className="group flex items-center gap-3 label hover:text-paper">
            <span className="relative h-8 w-px overflow-hidden bg-white/15" aria-hidden="true">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-signal" />
            </span>
            Scroll to explore
          </a>
          <span className="label hidden sm:block">Frontend · Backend · AI integrations</span>
        </motion.div>
      </div>
    </section>
  );
}
