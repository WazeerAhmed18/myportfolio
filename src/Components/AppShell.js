"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import Lenis from "lenis";
import Loader from "./Loader";
import Cursor from "./Cursor";

const IntroContext = createContext(true);

/** True once the intro loader has finished, so sections can time their entrances. */
export const useIntroDone = () => useContext(IntroContext);

export default function AppShell({ children }) {
  const [loading, setLoading] = useState(true);

  // Skip the intro entirely for reduced-motion users.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setLoading(false);
  }, []);

  // Smooth scrolling (Lenis) — disabled for reduced motion; handles in-page anchors with nav offset.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      autoRaf: true,
      anchors: { offset: -24 },
    });
    window.__lenis = lenis;
    return () => {
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  // Lock scroll while the loader is up.
  useEffect(() => {
    const lenis = window.__lenis;
    if (loading) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
  }, [loading]);

  return (
    <MotionConfig reducedMotion="user">
      <IntroContext.Provider value={!loading}>
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-signal px-4 py-2 font-mono text-xs uppercase text-ink transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <AnimatePresence>{loading && <Loader key="loader" onDone={() => setLoading(false)} />}</AnimatePresence>
        <Cursor />
        <div className="grain" aria-hidden="true" />
        {children}
      </IntroContext.Provider>
    </MotionConfig>
  );
}
