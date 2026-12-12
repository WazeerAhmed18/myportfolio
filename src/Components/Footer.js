"use client";
import { navLinks, profile, contact } from "@/data/portfolio";
import { onAnchorClick } from "./ui/scroll";
import { usePalette, ShortcutHint } from "./CommandPalette";

export default function Footer() {
  const { open } = usePalette();
  return (
    <footer className="border-t border-line">
      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-lg font-semibold tracking-tight">{profile.name}</p>
          <p className="mt-2 max-w-sm text-[14px] text-muted">{profile.intro}</p>
          <button type="button" onClick={open} className="mt-5 flex items-center gap-2 text-[13px] text-muted transition-colors hover:text-fg">
            <ShortcutHint /> opens the command menu
          </button>
        </div>
        <nav aria-label="Footer" className="lg:col-span-3 lg:col-start-7">
          <p className="label">Navigate</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-[14px]">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} onClick={onAnchorClick(l.id)} className="link-underline text-muted transition-colors hover:text-fg">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="lg:col-span-3">
          <p className="label">Elsewhere</p>
          <ul className="mt-4 space-y-2 text-[14px]">
            {contact.socials.map((s) => (
              <li key={s.id}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline text-muted transition-colors hover:text-fg">
                  {s.label} ↗
                </a>
              </li>
            ))}
            <li>
              <a href={profile.resume} download={profile.resumeFileName} className="link-underline text-muted transition-colors hover:text-fg">
                Resume ↓
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="shell flex flex-col items-start justify-between gap-3 border-t border-line py-6 sm:flex-row sm:items-center">
        <p className="font-mono text-[11px] text-muted">
          © {new Date().getFullYear()} {profile.name} · Built with Next.js, Tailwind CSS &amp; Framer Motion
        </p>
        <a href="#top" onClick={onAnchorClick("top")} className="group flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted hover:text-fg">
          Back to top
          <span className="grid h-7 w-7 place-items-center rounded-full border border-line transition-colors duration-300 group-hover:border-fg group-hover:bg-fg group-hover:text-bg" aria-hidden="true">
            ↑
          </span>
        </a>
      </div>
    </footer>
  );
}
