"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import Lenis from "lenis";
import { ThemeProvider } from "./ui/theme";
import { CommandPaletteProvider } from "./CommandPalette";
import Loader from "./Loader";

const IntroContext = createContext(true);

/** True once the intro loader is lifting (or was skipped), so the hero can time its entrance. */
export const useIntroDone = () => useContext(IntroContext);

/** Jumps (no animation) to the section named in the URL hash, e.g. after a refresh on /#work. */
function jumpToHash() {
  if (!location.hash) return;
  let el = null;
  try {
    el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  } catch {}
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { immediate: true, force: true });
  else el.scrollIntoView();
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.001 });
  return <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-accent" aria-hidden="true" />;
}

export default function AppShell({ children }) {
  const [showLoader, setShowLoader] = useState(true);
  const [introDone, setIntroDone] = useState(false);
  const [replay, setReplay] = useState(0);

  // Smooth scrolling (Lenis) — disabled for reduced motion.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      autoRaf: true,
    });
    window.__lenis = lenis;
    // While the intro plays, scrolling is held; a #hash is honoured when the curtain lifts.
    if (document.documentElement.hasAttribute("data-intro")) lenis.stop();
    else jumpToHash();
    return () => {
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  // Replay the intro when the page is restored from the back/forward cache
  // (e.g. returning to the portfolio with the Back button), where scripts don't re-run.
  useEffect(() => {
    const onPageShow = (e) => {
      if (!e.persisted || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      document.documentElement.setAttribute("data-intro", "");
      window.__lenis?.stop();
      setIntroDone(false);
      setReplay((n) => n + 1);
      setShowLoader(true);
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  // The curtain starts lifting: land on the URL's section (if any) underneath it,
  // and let the page animate in.
  const onLoaderDone = useCallback(() => {
    jumpToHash();
    setIntroDone(true);
    setShowLoader(false);
  }, []);

  // Curtain fully gone: release scroll.
  const onExitComplete = useCallback(() => {
    document.documentElement.removeAttribute("data-intro");
    window.__lenis?.start();
  }, []);

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <CommandPaletteProvider>
          <IntroContext.Provider value={introDone}>
            <a
              href="#main"
              className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-accent px-4 py-2 font-mono text-xs uppercase text-on-accent transition-transform focus:translate-y-0"
            >
              Skip to content
            </a>
            <AnimatePresence onExitComplete={onExitComplete}>{showLoader && <Loader key={`intro-${replay}`} replay={replay > 0} onDone={onLoaderDone} />}</AnimatePresence>
            <ScrollProgress />
            {children}
          </IntroContext.Provider>
        </CommandPaletteProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}
