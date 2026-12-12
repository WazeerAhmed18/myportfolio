"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/data/portfolio";
import { EASE } from "./ui/Reveal";

const MIN_MS = 1700; // never faster than this, so the sequence can breathe
const MAX_MS = 4000; // hard cap: never stuck, even if an asset hangs
const RESOLVE_MS = 650; // the "resolve" beat at 100% before the doors open
const DOORS = [0.76, 0, 0.24, 1];

const NAME = `${profile.firstName} ${profile.lastName.split(" ")[0]}`.toUpperCase(); // "WAZEER AHMED"
const WORDS = NAME.split(" ");
const LETTER_COUNT = NAME.replace(/ /g, "").length;

const STATUS = [
  { at: 0, text: "Initializing" },
  { at: 18, text: "Compiling interfaces" },
  { at: 42, text: "Wiring APIs & data" },
  { at: 66, text: "Syncing real-time voice" },
  { at: 88, text: "Polishing the details" },
  { at: 100, text: "Ready" },
];

const easeOut = (t) => 1 - Math.pow(1 - t, 3);
// Each letter rises in (CSS) on this schedule; its meter only starts once it has landed.
const letterDelay = (i) => 120 + i * 35;
const RISE_MS = 800;
// Gentle in-out: the middle of the load gets the most screen time (the equaliser moment).
const easeInOut = (t) => (1 - Math.cos(Math.PI * t)) / 2;
const clamp01 = (v) => Math.max(0, Math.min(1, v));

/* ---------------------------------------------------------------------------
 * Scene: the full-screen composition. It is rendered twice — once per "door" —
 * and each copy is clipped to its half of the screen, so at 100% the page can
 * split open along the seam. Per-frame values flow in through CSS variables
 * (--p, --lvl-*, --dx, --dy) written straight to the DOM, not React state.
 * ------------------------------------------------------------------------- */
function Scene({ value, status, duplicate }) {
  let li = 0;
  return (
    <div className="absolute inset-0 overflow-hidden bg-bg" aria-hidden={duplicate || undefined}>
      {/* Atmosphere */}
      <div className="intro-glow pointer-events-none absolute left-1/2 top-1/2 h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full" />
      <div className="pointer-events-none absolute inset-0 hidden md:block">
        {[12.5, 37.5, 62.5, 87.5].map((x, i) => (
          <span key={x} className="intro-vline absolute bottom-0 top-0 w-px bg-line" style={{ left: `${x}%`, animationDelay: `${i * 90}ms` }} />
        ))}
      </div>
      <span className="intro-hline absolute inset-x-0 top-1/2 h-px bg-line" />

      {/* Top bar */}
      <div className="intro-fade absolute inset-x-5 top-5 flex items-center justify-between gap-4 sm:inset-x-10 sm:top-8" style={{ animationDelay: "250ms" }}>
        <div className="flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-fg font-mono text-[12px] font-semibold text-bg">WA</span>
          <span className="label hidden sm:inline">Portfolio ©{new Date().getFullYear()}</span>
        </div>
        <span className="label text-right">
          {profile.title} <span className="text-subtle">—</span> Chennai, IN
        </span>
      </div>

      {/* Centrepiece: the name is the progress indicator */}
      <div className="absolute inset-x-5 top-1/2 -translate-y-1/2 sm:inset-x-10 lg:inset-x-[8%]">
        <div className="relative">
          <p className="intro-fade label absolute bottom-full left-0 mb-5 flex items-center gap-2 sm:mb-7" style={{ animationDelay: "350ms" }}>
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-accent" />
            Full-stack developer
            <span className="hidden text-subtle sm:inline">· React · Next.js · Node.js</span>
          </p>

          <div className="intro-name flex flex-col font-semibold leading-[0.8] tracking-[-0.045em] md:flex-row md:justify-between md:gap-[0.28em]">
            {WORDS.map((word) => (
              <span key={word} className="flex">
                {word.split("").map((ch) => {
                  const i = li++;
                  return (
                    <span key={i} className="intro-letter relative inline-block" style={{ "--lvl": `var(--lvl-${i}, 0)`, animationDelay: `${letterDelay(i)}ms` }}>
                      <span className="intro-outline block">{ch}</span>
                      <span className="intro-fill absolute inset-0">{ch}</span>
                      <span className="intro-meniscus absolute inset-x-[6%] h-[2px] rounded-full bg-accent" />
                    </span>
                  );
                })}
              </span>
            ))}
          </div>

          <div className="absolute left-0 right-0 top-full mt-6 sm:mt-9">
            <div className="flex items-end justify-between gap-6">
              <p className="intro-fade max-w-md font-serif text-[clamp(1.1rem,2.1vw,1.7rem)] italic leading-snug text-muted" style={{ animationDelay: "650ms" }}>
                Interfaces people trust — <span className="text-fg">and the systems behind them.</span>
              </p>
              <div className="intro-fade shrink-0 text-right" style={{ animationDelay: "500ms" }}>
                <span className="text-[clamp(2.1rem,5vw,3.6rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums">{String(value).padStart(3, "0")}</span>
                <span className="ml-0.5 font-serif text-[clamp(1.2rem,2.5vw,1.8rem)] italic text-accent">%</span>
              </div>
            </div>

            {/* Measurement ruler */}
            <div className="intro-fade relative mt-4 h-5" style={{ animationDelay: "550ms" }}>
              <div className="intro-ruler absolute inset-0 text-fg/25" />
              <div className="intro-ruler intro-ruler-on absolute inset-0 text-accent" />
              <span className="intro-marker absolute -top-1.5 bottom-0 w-px bg-accent" />
            </div>

            <div className="mt-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              <span className="relative inline-grid h-4 overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={status}
                    className="col-start-1 row-start-1 whitespace-nowrap"
                    initial={{ y: "110%", opacity: 0, filter: "blur(4px)" }}
                    animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: "-110%", opacity: 0, filter: "blur(4px)" }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    {status}
                    {status !== "Ready" && "…"}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="text-subtle">{value < 100 ? "Loading" : "Welcome"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="intro-fade absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 font-mono text-[11px] text-subtle sm:inset-x-10 sm:bottom-8" style={{ animationDelay: "800ms" }}>
        <span>13.05° N, 80.22° E</span>
        <span className="hidden sm:inline">Designed &amp; engineered by {profile.firstName}</span>
      </div>
    </div>
  );
}

/* Particles that drift, then gather onto the seam as loading completes. */
function Particles({ progressRef, resolveRef }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let parts = [];
    let raf = 0;
    let fg = "18,18,22";
    let accent = "40,64,245";

    const readColors = () => {
      const s = getComputedStyle(document.documentElement);
      fg = s.getPropertyValue("--fg").trim().split(/\s+/).join(",");
      accent = s.getPropertyValue("--accent").trim().split(/\s+/).join(",");
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = w < 640 ? 38 : 90;
      parts = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.6 + Math.random() * 1.5,
        s: 0.2 + Math.random() * 0.6,
        ph: Math.random() * Math.PI * 2,
        accent: Math.random() < 0.2,
        lag: Math.random() * 0.35,
      }));
    };
    readColors();
    resize();
    window.addEventListener("resize", resize);

    const t0 = performance.now();
    const draw = (now) => {
      const t = (now - t0) / 1000;
      const p = progressRef.current;
      const r = resolveRef.current;
      const cy = h / 2;
      ctx.clearRect(0, 0, w, h);
      for (const q of parts) {
        const conv = easeOut(clamp01((p - q.lag) / (1 - q.lag)));
        const pull = Math.min(1, conv * 0.55 + r);
        const hx = q.x + Math.sin(t * q.s + q.ph) * 24 * (1 - r);
        const hy = q.y + Math.cos(t * q.s * 0.8 + q.ph) * 18;
        const y = hy + (cy - hy) * pull;
        const a = (0.12 + 0.4 * conv) * (1 - r * 0.6);
        ctx.fillStyle = `rgba(${q.accent ? accent : fg},${a})`;
        ctx.beginPath();
        // Stretch into dashes as they collapse onto the seam.
        if (r > 0) ctx.ellipse(hx, y, q.r + r * 6, q.r * (1 - r * 0.6), 0, 0, Math.PI * 2);
        else ctx.arc(hx, y, q.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [progressRef, resolveRef]);
  return <canvas ref={ref} className="h-full w-full" />;
}

/**
 * Intro shown on every page load / refresh. Visibility is decided before paint by
 * the inline script in layout.js (html[data-intro]); reduced-motion visitors skip it.
 * Progress follows real page readiness (load event + fonts), eased, clamped to MIN/MAX.
 */
export default function Loader({ onDone, replay = false }) {
  const [skip, setSkip] = useState(false);
  const [value, setValue] = useState(0);
  const [phase, setPhase] = useState("load"); // load | resolve
  const rootRef = useRef(null);
  const progressRef = useRef(0);
  const resolveRef = useRef(0);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    const root = document.documentElement;
    if (!root.hasAttribute("data-intro")) {
      setSkip(true);
      doneRef.current();
      return;
    }
    const el = rootRef.current;

    let ready = document.readyState === "complete";
    let fontsReady = !document.fonts;
    const onLoad = () => (ready = true);
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(() => (fontsReady = true));

    // Depth: the outline layer drifts against the pointer (gently on its own on touch).
    const pointer = { x: 0, y: 0, active: false };
    const onPointer = (e) => {
      pointer.active = true;
      pointer.x = e.clientX / window.innerWidth - 0.5;
      pointer.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    // On a real load, performance.now() counts from navigation start, so time spent
    // downloading and hydrating JS counts toward MIN/MAX — a slow boot never adds delay.
    // On a back/forward-cache replay the clock starts when the loader mounts.
    const origin = replay ? performance.now() : 0;
    let shown = 0;
    let last = performance.now();
    let lastInt = -1;
    let raf = 0;
    let resolveAt = 0;
    let dx = 0;
    let dy = 0;

    const tick = (now) => {
      const elapsed = now - origin;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now / 1000;

      if (!resolveAt) {
        const loaded = (ready && fontsReady) || elapsed > MAX_MS;
        let target = easeInOut(Math.min(1, elapsed / MIN_MS)) * 100;
        if (!loaded) target = Math.min(target, 92);
        shown += (target - shown) * Math.min(1, dt * 9);
        if (loaded && target >= 100 && shown > 99.4) shown = 100;
      }
      const p = shown / 100;
      progressRef.current = p;

      // Letters behave like level meters: they bounce around the true progress,
      // and settle as it approaches 100% — the signal resolving into the name.
      const settle = Math.pow(1 - p, 1.4);
      for (let i = 0; i < LETTER_COUNT; i++) {
        const wobble = (Math.sin(t * 7.3 + i * 1.7) * 0.6 + Math.sin(t * 3.1 + i * 0.9) * 0.4) * 0.38 * settle;
        const bias = (i / (LETTER_COUNT - 1) - 0.5) * 0.25 * settle; // gentle left-to-right sweep
        const arrived = replay ? 1 : clamp01((elapsed - letterDelay(i) - RISE_MS * 0.55) / 350);
        const lvl = resolveAt ? 1 : clamp01(p * 1.08 - bias + wobble * (p > 0.02 ? 1 : 0)) * arrived;
        el.style.setProperty(`--lvl-${i}`, lvl.toFixed(3));
      }
      el.style.setProperty("--p", p.toFixed(4));

      // Parallax depth for the outline layer.
      const tx = pointer.active ? pointer.x * 14 : Math.sin(t * 0.6) * 4;
      const ty = pointer.active ? pointer.y * 10 : Math.cos(t * 0.5) * 3;
      dx += (tx - dx) * Math.min(1, dt * 5);
      dy += (ty - dy) * Math.min(1, dt * 5);
      el.style.setProperty("--dx", `${dx.toFixed(2)}px`);
      el.style.setProperty("--dy", `${dy.toFixed(2)}px`);

      const int = Math.floor(shown);
      if (int !== lastInt) {
        lastInt = int;
        setValue(int);
      }

      if (shown >= 100 && !resolveAt) {
        resolveAt = now;
        setPhase("resolve");
      }
      if (resolveAt) {
        resolveRef.current = clamp01((now - resolveAt) / RESOLVE_MS);
        if (now - resolveAt >= RESOLVE_MS) {
          doneRef.current();
          return;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", onLoad);
      window.removeEventListener("pointermove", onPointer);
    };
  }, [replay]);

  if (skip) return null;

  const status = STATUS.reduce((acc, s) => (value >= s.at ? s.text : acc), STATUS[0].text);

  return (
    <motion.div
      id="intro"
      ref={rootRef}
      data-phase={phase}
      className="fixed inset-0 z-[90] text-fg"
      style={{ "--p": 0 }}
      initial="show"
      exit="exit"
      variants={{ show: { opacity: 1 }, exit: { opacity: 0, transition: { delay: 1.15, duration: 0.2 } } }}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      aria-label={`Loading portfolio, ${value} percent`}
    >
      {/* Top door */}
      <motion.div
        className="absolute inset-0"
        style={{ clipPath: "inset(0 0 50% 0)" }}
        variants={{ show: { y: 0 }, exit: { y: "-100%", transition: { duration: 1.1, ease: DOORS, delay: 0.08 } } }}
      >
        <Scene value={value} status={status} />
      </motion.div>
      {/* Bottom door (visual duplicate, hidden from assistive tech) */}
      <motion.div
        className="absolute inset-0"
        style={{ clipPath: "inset(50% 0 0 0)" }}
        variants={{ show: { y: 0 }, exit: { y: "100%", transition: { duration: 1.1, ease: DOORS, delay: 0.08 } } }}
      >
        <Scene value={value} status={status} duplicate />
      </motion.div>

      {/* Particles above both doors */}
      <motion.div className="pointer-events-none absolute inset-0" variants={{ show: { opacity: 1 }, exit: { opacity: 0, transition: { duration: 0.25 } } }}>
        <Particles progressRef={progressRef} resolveRef={resolveRef} />
      </motion.div>

      {/* The seam the page opens along */}
      <motion.span
        className="pointer-events-none absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 origin-center bg-accent"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: phase === "resolve" ? 1 : 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        variants={{ exit: { opacity: 0, transition: { duration: 0.5, delay: 0.25 } } }}
      />
    </motion.div>
  );
}
