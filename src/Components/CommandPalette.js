"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { contact, navLinks, profile } from "@/data/portfolio";
import { useTheme } from "./ui/theme";
import { scrollToId } from "./ui/scroll";
import { EASE } from "./ui/Reveal";

const PaletteContext = createContext({ open: () => {} });
export const usePalette = () => useContext(PaletteContext);

const isMac = () => typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

/** Shortcut hint that renders ⌘K on Apple devices and Ctrl K elsewhere. */
export function ShortcutHint({ className = "" }) {
  const [mac, setMac] = useState(true);
  useEffect(() => setMac(isMac()), []);
  return (
    <span className={`flex items-center gap-1 ${className}`} aria-hidden="true">
      <kbd className="kbd">{mac ? "⌘" : "Ctrl"}</kbd>
      <kbd className="kbd">K</kbd>
    </span>
  );
}

function copyText(text) {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text);
  const ta = document.createElement("textarea");
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  document.execCommand("copy");
  ta.remove();
  return Promise.resolve();
}

/**
 * ⌘K / Ctrl+K command palette: jump to any section, switch theme, copy the
 * email, grab the résumé or open profiles — all from the keyboard.
 */
export function CommandPaletteProvider({ children }) {
  const [isOpen, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState("");
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const returnFocus = useRef(null);
  const { theme, toggleTheme } = useTheme();

  const open = useCallback(() => {
    returnFocus.current = document.activeElement;
    setQuery("");
    setActive(0);
    setOpen(true);
  }, []);
  const close = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => returnFocus.current?.focus?.());
  }, []);

  const flash = (msg) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 2000);
  };

  const commands = useMemo(
    () => [
      { group: "Navigate", label: "Home", hint: "Top of page", run: () => scrollToId("top") },
      ...navLinks.map((l, i) => ({ group: "Navigate", label: l.label, hint: `Section ${String(i + 1).padStart(2, "0")}`, run: () => scrollToId(l.id) })),
      { group: "Actions", label: theme === "dark" ? "Switch to light theme" : "Switch to dark theme", hint: "Theme", run: () => toggleTheme() },
      { group: "Actions", label: "Copy email address", hint: contact.email, run: () => copyText(contact.email).then(() => flash("Email copied")) },
      { group: "Actions", label: "Send an email", hint: "Opens mail app", run: () => (window.location.href = `mailto:${contact.email}`) },
      {
        group: "Actions",
        label: "Download Resume",
        hint: "PDF",
        run: () => {
          const a = document.createElement("a");
          a.href = profile.resume;
          a.download = profile.resumeFileName;
          a.click();
        },
      },
      ...contact.socials.map((s) => ({ group: "Profiles", label: `Open ${s.label}`, hint: s.handle, run: () => window.open(s.href, "_blank", "noopener,noreferrer") })),
    ],
    [theme, toggleTheme]
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.label} ${c.hint} ${c.group}`.toLowerCase().includes(q));
  }, [commands, query]);

  // Global shortcut.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        isOpen ? close() : open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, open, close]);

  // Pause smooth scroll and focus the search field while open.
  useEffect(() => {
    if (!isOpen) return;
    window.__lenis?.stop();
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      cancelAnimationFrame(id);
      window.__lenis?.start();
    };
  }, [isOpen]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const run = (cmd) => {
    close();
    // Let the dialog unmount before scrolling / switching theme.
    window.setTimeout(() => cmd.run(), 60);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (results.length ? (a + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (results.length ? (a - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (results[active]) run(results[active]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Tab") {
      // Keep focus inside the dialog.
      e.preventDefault();
    }
  };

  let lastGroup = null;

  return (
    <PaletteContext.Provider value={{ open }}>
      {children}

      <AnimatePresence>
        {isOpen && (
          <motion.div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[14vh]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            <div className="absolute inset-0 bg-bg/60 backdrop-blur-sm" onClick={close} aria-hidden="true" />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command menu"
              className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-surface shadow-lift"
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.28, ease: EASE }}
            >
              <div className="flex items-center gap-3 border-b border-line px-4">
                <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-subtle" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <circle cx="9" cy="9" r="6" />
                  <path d="m14 14 4 4" strokeLinecap="round" />
                </svg>
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={onKeyDown}
                  placeholder="Jump to a section or run an action…"
                  className="h-14 w-full bg-transparent text-[15px] text-fg placeholder:text-subtle focus:outline-none"
                  role="combobox"
                  aria-expanded="true"
                  aria-controls="palette-list"
                  aria-activedescendant={results[active] ? `palette-item-${active}` : undefined}
                  aria-autocomplete="list"
                />
                <kbd className="kbd">Esc</kbd>
              </div>

              <ul id="palette-list" ref={listRef} role="listbox" className="max-h-[min(60vh,380px)] overflow-y-auto p-2" data-lenis-prevent>
                {results.length === 0 && <li className="px-3 py-8 text-center text-sm text-muted">No matches for “{query}”.</li>}
                {results.map((cmd, i) => {
                  const header = cmd.group !== lastGroup;
                  lastGroup = cmd.group;
                  return (
                    <li key={`${cmd.group}-${cmd.label}`} role="presentation">
                      {header && <p className="label px-3 pb-1.5 pt-3 text-[10px]">{cmd.group}</p>}
                      <div
                        id={`palette-item-${i}`}
                        role="option"
                        aria-selected={i === active}
                        data-index={i}
                        onMouseMove={() => setActive(i)}
                        onClick={() => run(cmd)}
                        className={`flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                          i === active ? "bg-raised text-fg" : "text-muted"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span className={`h-1.5 w-1.5 rounded-full transition-colors ${i === active ? "bg-accent" : "bg-line"}`} aria-hidden="true" />
                          {cmd.label}
                        </span>
                        <span className="truncate font-mono text-[11px] text-subtle">{cmd.hint}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 font-mono text-[10px] text-subtle">
                <span className="flex items-center gap-1.5">
                  <kbd className="kbd">↑</kbd>
                  <kbd className="kbd">↓</kbd> navigate
                </span>
                <span className="flex items-center gap-1.5">
                  <kbd className="kbd">↵</kbd> select
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            className="fixed bottom-6 left-1/2 z-[75] -translate-x-1/2 rounded-full bg-fg px-4 py-2 text-sm text-bg shadow-lift"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </PaletteContext.Provider>
  );
}
