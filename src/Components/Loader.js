"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { EASE } from "./ui/Reveal";

const DURATION = 1400;

/** Intro: a counter runs to 100, then the curtain lifts off the page. */
export default function Loader({ onDone }) {
  const [count, setCount] = useState(0);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => doneRef.current(), 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex flex-col justify-between bg-ink p-6 sm:p-10"
      initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
      exit={{ clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } }}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="flex items-center justify-between">
        <span className="label">Wazeer Ahmed — Portfolio</span>
        <span className="label">Chennai, IN</span>
      </div>

      <div className="flex items-end justify-between gap-6">
        <motion.p
          className="max-w-xs font-serif text-2xl italic text-paper-dim sm:text-3xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          Interfaces &amp; the systems behind them.
        </motion.p>
        <span className="font-sans text-[22vw] font-semibold leading-[0.8] tracking-tighter text-paper tabular-nums sm:text-[14vw]">
          {count}
          <span className="text-signal">%</span>
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/5">
        <div className="h-full bg-signal" style={{ width: `${count}%` }} />
      </div>
    </motion.div>
  );
}
