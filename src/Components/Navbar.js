"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { navLinks, profile, contact } from "@/data/portfolio";
import { EASE } from "./ui/Reveal";
import { ThemeToggle } from "./ui/theme";
import { onAnchorClick } from "./ui/scroll";
import { usePalette, ShortcutHint } from "./CommandPalette";
import { useIntroDone } from "./AppShell";

function useActiveSection(ids) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ["top", ...ids].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

const ids = navLinks.map((l) => l.id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(ids);
  const { scrollY } = useScroll();
  const { open: openPalette } = usePalette();
  const ready = useIntroDone();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 480 && !open);
    setScrolled(y > 24);
  });

  // Escape closes the mobile menu; scroll is locked while it is open.
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    document.body.style.overflow = open ? "hidden" : "";
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        initial={{ y: -80, opacity: 0 }}
        animate={ready ? { y: hidden ? -80 : 0, opacity: 1 } : { y: -80, opacity: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <div
          className={`border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
            scrolled || open ? "border-line bg-bg/75 backdrop-blur-xl backdrop-saturate-150" : "border-transparent"
          }`}
        >
          <div className="shell flex h-16 items-center justify-between gap-4">
            <a href="#top" onClick={onAnchorClick("top", () => setOpen(false))} className="group flex items-center gap-3" aria-label={`${profile.name} — back to top`}>
              <span className="relative grid h-8 w-8 place-items-center overflow-hidden rounded-lg bg-fg font-mono text-[12px] font-semibold text-bg">
                <span className="transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-8">WA</span>
                <span className="absolute translate-y-8 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0">↑</span>
              </span>
              <span className="hidden text-sm font-medium tracking-tight sm:block">
                {profile.name}
                <span className="ml-2 font-normal text-muted">/ {profile.title}</span>
              </span>
            </a>

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-0.5">
                {navLinks.map((link) => {
                  const isActive = active === link.id;
                  return (
                    <li key={link.id} className="relative">
                      <a
                        href={`#${link.id}`}
                        onClick={onAnchorClick(link.id)}
                        aria-current={isActive ? "true" : undefined}
                        className={`relative z-10 block rounded-full px-3.5 py-1.5 text-[13px] transition-colors duration-300 ${isActive ? "text-fg" : "text-muted hover:text-fg"}`}
                      >
                        {link.label}
                      </a>
                      {isActive && (
                        <motion.span layoutId="nav-active" className="absolute inset-0 rounded-full border border-line bg-surface shadow-soft" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={openPalette}
                className="hidden h-9 items-center gap-3 rounded-full border border-line bg-surface pl-3.5 pr-2 text-[13px] text-muted transition-colors hover:border-fg/40 hover:text-fg md:flex"
                aria-label="Open command menu"
              >
                Quick jump
                <ShortcutHint />
              </button>
              <ThemeToggle />
              <a href={profile.resume} download={profile.resumeFileName} className="btn-primary hidden !px-4 !py-2 text-[13px] sm:inline-flex">
                Resume
                <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M6 2v7M3 6l3 3 3-3M2 11h8" />
                </svg>
              </a>
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface lg:hidden"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
              >
                <span className="relative block h-2.5 w-4" aria-hidden="true">
                  <span className={`absolute left-0 h-[1.5px] w-4 rounded bg-fg transition-all duration-300 ${open ? "top-[4px] rotate-45" : "top-0"}`} />
                  <span className={`absolute left-0 h-[1.5px] w-4 rounded bg-fg transition-all duration-300 ${open ? "top-[4px] -rotate-45" : "top-[8.5px]"}`} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col justify-between overflow-y-auto border-t border-line bg-bg px-5 pb-8 pt-6 sm:px-8 lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <nav aria-label="Mobile">
              <ul className="divide-y divide-line border-y border-line">
                {navLinks.map((link, i) => (
                  <motion.li key={link.id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.04, duration: 0.5, ease: EASE }}>
                    <a href={`#${link.id}`} onClick={onAnchorClick(link.id, () => setOpen(false))} className="flex items-center justify-between py-4">
                      <span className={`text-2xl font-medium tracking-tight ${active === link.id ? "text-accent" : ""}`}>{link.label}</span>
                      <span className="font-mono text-[11px] text-subtle">0{i + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.div className="mt-10 space-y-4" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.3 } }}>
              <a href={`mailto:${contact.email}`} className="block break-all text-muted">
                {contact.email}
              </a>
              <div className="flex flex-wrap gap-2">
                {contact.socials.map((s) => (
                  <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" className="chip !px-3 !py-1.5">
                    {s.label} ↗
                  </a>
                ))}
                <a href={profile.resume} download={profile.resumeFileName} className="chip !border-accent/40 !px-3 !py-1.5 !text-accent">
                  Resume ↓
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
