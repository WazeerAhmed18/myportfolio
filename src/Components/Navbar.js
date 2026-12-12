"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { navLinks, profile, contact } from "@/data/portfolio";
import { useIntroDone } from "./AppShell";
import { EASE } from "./ui/Reveal";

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

function useActiveSection(ids) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    const hero = document.getElementById("top");
    if (hero) observer.observe(hero);
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

const ids = navLinks.map((l) => l.id);

export default function Navbar() {
  const ready = useIntroDone();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(ids);
  const time = useLocalTime(profile.timezone);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 400 && !open);
    setScrolled(y > 40);
  });

  // Close on Escape; lock scroll while the mobile menu is open.
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    document.body.style.overflow = open ? "hidden" : "";
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const goTo = (e, id) => {
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (!el) return;
      if (window.__lenis) {
        window.__lenis.start();
        window.__lenis.scrollTo(el, { offset: -24 });
      } else el.scrollIntoView();
      history.replaceState(null, "", `#${id}`);
    });
  };

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        initial={{ y: -100 }}
        animate={{ y: ready ? (hidden ? -100 : 0) : -100 }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <div className="shell flex items-center justify-between gap-4 py-4">
          <a href="#top" className="group flex items-center gap-3" aria-label="Wazeer Ahmed — back to top">
            <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-white/15 bg-ink/60 font-serif text-lg italic backdrop-blur-md transition-colors duration-500 group-hover:border-signal">
              <span className="transition-transform duration-500 group-hover:-translate-y-10">wa</span>
              <span className="absolute translate-y-10 text-signal transition-transform duration-500 group-hover:translate-y-0">wa</span>
            </span>
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="text-sm font-medium">{profile.name}</span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-paper-mute">{profile.title}</span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul
              className={`flex items-center gap-1 rounded-full border p-1.5 backdrop-blur-xl transition-colors duration-500 ${
                scrolled ? "border-white/10 bg-ink-800/70" : "border-white/5 bg-white/[0.02]"
              }`}
            >
              {navLinks.map((link) => (
                <li key={link.id} className="relative">
                  <a
                    href={`#${link.id}`}
                    aria-current={active === link.id ? "true" : undefined}
                    className={`relative z-10 block rounded-full px-4 py-2 text-sm transition-colors duration-300 ${
                      active === link.id ? "text-ink" : "text-paper-dim hover:text-paper"
                    }`}
                  >
                    {link.label}
                  </a>
                  {active === link.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-signal"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-paper-mute lg:flex">
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-signal" aria-hidden="true" />
              Chennai {time && <span className="tabular-nums text-paper-dim">{time}</span>}
            </span>
            <a
              href={profile.resume}
              download={profile.resumeFileName}
              className="hidden rounded-full border border-white/15 px-4 py-2 text-sm transition-colors duration-300 hover:border-signal hover:text-signal sm:inline-block"
            >
              Résumé
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="relative grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-ink/70 backdrop-blur-md md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className="relative block h-3 w-5" aria-hidden="true">
                <span className={`absolute left-0 h-px w-5 bg-paper transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px w-5 bg-paper transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink-800 px-6 pb-10 pt-28 md:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 40px)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Mobile">
              <ul className="space-y-1">
                {navLinks.map((link, i) => (
                  <li key={link.id} className="overflow-hidden">
                    <motion.a
                      href={`#${link.id}`}
                      onClick={(e) => goTo(e, link.id)}
                      className="flex items-baseline gap-4 py-1 text-5xl font-medium tracking-tight"
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      transition={{ delay: 0.2 + i * 0.06, duration: 0.7, ease: EASE }}
                    >
                      <span className="font-mono text-xs text-signal">0{i + 1}</span>
                      <span className={active === link.id ? "font-serif italic text-signal" : ""}>{link.label}</span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="space-y-4 border-t border-white/10 pt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.55 } }}
            >
              <a href={`mailto:${contact.email}`} className="block break-all text-lg text-paper-dim">
                {contact.email}
              </a>
              <div className="flex flex-wrap gap-3">
                {contact.socials.map((s) => (
                  <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" className="chip">
                    {s.label} ↗
                  </a>
                ))}
                <a href={profile.resume} download={profile.resumeFileName} className="chip border-signal/40 text-signal">
                  Résumé ↓
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
