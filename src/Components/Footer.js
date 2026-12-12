"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { navLinks, profile, contact } from "@/data/portfolio";

export default function Footer() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["-12%", "0%"]);

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-white/10 pt-16">
      <div className="shell grid gap-10 sm:grid-cols-3">
        <div>
          <p className="label">Navigate</p>
          <ul className="mt-4 space-y-2">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="text-paper-dim transition-colors hover:text-signal">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label">Elsewhere</p>
          <ul className="mt-4 space-y-2">
            {contact.socials.map((s) => (
              <li key={s.id}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-paper-dim transition-colors hover:text-signal">
                  {s.label} ↗
                </a>
              </li>
            ))}
            <li>
              <a href={profile.resume} download={profile.resumeFileName} className="text-paper-dim transition-colors hover:text-signal">
                Résumé ↓
              </a>
            </li>
          </ul>
        </div>
        <div className="sm:text-right">
          <p className="label">Back to top</p>
          <a
            href="#top"
            className="group mt-4 inline-grid h-14 w-14 place-items-center rounded-full border border-white/15 transition-colors duration-300 hover:border-signal hover:bg-signal hover:text-ink"
            aria-label="Back to top"
          >
            <span className="transition-transform duration-300 group-hover:-translate-y-1" aria-hidden="true">
              ↑
            </span>
          </a>
        </div>
      </div>

      <motion.div style={{ x }} className="mt-16 select-none whitespace-nowrap text-[22vw] font-semibold leading-[0.8] tracking-tighter text-outline" aria-hidden="true">
        Wazeer <span className="font-serif font-normal italic">Ahmed</span>
      </motion.div>

      <div className="shell flex flex-col justify-between gap-2 border-t border-white/10 py-6 sm:flex-row">
        <p className="label">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="label">Built with Next.js, Tailwind CSS &amp; Framer Motion</p>
      </div>
    </footer>
  );
}
