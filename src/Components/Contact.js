"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SiGithub, SiWhatsapp, SiGmail } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";
import { contact, profile } from "@/data/portfolio";
import SectionLabel from "./ui/SectionLabel";
import { MaskText, Reveal, EASE } from "./ui/Reveal";
import Magnetic from "./ui/Magnetic";

const socialIcons = { linkedin: FaLinkedinIn, github: SiGithub, whatsapp: SiWhatsapp };
const topics = ["Full-time role", "Freelance project", "Collaboration", "Just saying hi"];

function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
    } catch {
      // Fallback for browsers without async clipboard access.
      const ta = document.createElement("textarea");
      ta.value = contact.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <button
      type="button"
      onClick={copy}
      data-cursor={copied ? "Copied" : "Copy"}
      className="group relative w-full overflow-hidden rounded-2xl border border-white/10 bg-ink-800 p-6 text-left transition-colors duration-500 hover:border-signal/50 sm:p-8"
      aria-label={`Copy email address ${contact.email}`}
    >
      <span className="label flex items-center gap-2">
        <SiGmail aria-hidden="true" /> Email — click to copy
      </span>
      <span className="mt-4 block break-words text-[clamp(1.05rem,2.05vw,1.85rem)] font-medium tracking-tight transition-colors duration-300 group-hover:text-signal">
        {contact.email}
      </span>
      <span className="absolute right-6 top-6 h-6 overflow-hidden font-mono text-xs uppercase tracking-widest sm:right-8 sm:top-8" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? "y" : "n"}
            className={`block ${copied ? "text-signal" : "text-paper-mute"}`}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {copied ? "✓ Copied" : "Copy"}
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  );
}

/**
 * The site is static (no backend), so the form composes an email in the
 * visitor's mail client rather than pretending to send it.
 */
function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "", topic: topics[0] });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Please tell me your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "That email doesn't look right.";
    if (form.message.trim().length < 10) next.message = "A little more detail, please (10+ characters).";
    setErrors(next);
    if (Object.keys(next).length) return;

    const subject = `${form.topic} — from ${form.name}`;
    const body = `${form.message}\n\n— ${form.name}\n${form.email}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("opened");
  };

  const Field = ({ id, label, type = "text", textarea, autoComplete }) => (
    <div className="relative">
      <label htmlFor={id} className="label">
        {label}
      </label>
      {textarea ? (
        <textarea id={id} rows={4} value={form[id]} onChange={set(id)} className="field resize-none" aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `${id}-err` : undefined} placeholder="Tell me about the idea, role or problem…" />
      ) : (
        <input id={id} type={type} value={form[id]} onChange={set(id)} autoComplete={autoComplete} className="field" aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `${id}-err` : undefined} />
      )}
      <AnimatePresence>
        {errors[id] && (
          <motion.p id={`${id}-err`} className="mt-2 text-sm text-[#FF8A7A]" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {errors[id]}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="rounded-[28px] border border-white/10 bg-ink-800/60 p-6 backdrop-blur-sm sm:p-10">
      <fieldset>
        <legend className="label">I&apos;m reaching out about</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {topics.map((t) => (
            <label key={t} className="cursor-pointer">
              <input type="radio" name="topic" value={t} checked={form.topic === t} onChange={set("topic")} className="peer sr-only" />
              <span className="inline-block rounded-full border border-white/15 px-4 py-2 text-sm text-paper-dim transition-colors duration-300 peer-checked:border-signal peer-checked:bg-signal peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-signal hover:border-white/40">
                {t}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-10 grid gap-8 sm:grid-cols-2">
        {Field({ id: "name", label: "Your name", autoComplete: "name" })}
        {Field({ id: "email", label: "Your email", type: "email", autoComplete: "email" })}
      </div>
      <div className="mt-8">{Field({ id: "message", label: "Message", textarea: true })}</div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-xs text-sm text-paper-mute" aria-live="polite">
          {status === "opened" ? "Your email app should open with the message ready to send." : "Opens your email app with everything filled in."}
        </p>
        <Magnetic>
          <button type="submit" className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-signal px-7 py-4 text-sm font-medium text-ink">
            <span className="absolute inset-0 translate-y-full rounded-full bg-paper transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0" />
            <span className="relative">Send message</span>
            <span className="relative transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true">
              →
            </span>
          </button>
        </Magnetic>
      </div>
    </form>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/10 py-28 sm:py-40" aria-labelledby="contact-title">
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
      <div className="shell">
        <SectionLabel index="06">Contact</SectionLabel>
        <h2 id="contact-title" className="mt-8 text-mega font-semibold !leading-[0.9]">
          <MaskText text="Let's build" className="block" />
          <MaskText text="something." className="block font-serif font-normal italic text-signal" delay={0.15} />
        </h2>

        <div className="mt-20 grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <Reveal>
              <p className="max-w-md text-lg leading-relaxed text-paper-dim">
                Have a role, a product, or a gnarly real-time problem? I&apos;d love to hear about it. The quickest way to reach me is email.
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <CopyEmail />
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {contact.socials.map((s) => {
                  const Icon = socialIcons[s.id];
                  return (
                    <li key={s.id}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 py-5">
                        <span className="flex items-center gap-4">
                          <span className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition-colors duration-300 group-hover:border-signal group-hover:bg-signal group-hover:text-ink">
                            <Icon aria-hidden="true" />
                          </span>
                          <span className="text-lg font-medium">{s.label}</span>
                        </span>
                        <span className="flex items-center gap-3 text-paper-mute transition-colors group-hover:text-paper">
                          <span className="hidden text-sm sm:inline">{s.handle}</span>
                          <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true">
                            ↗
                          </span>
                        </span>
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </Reveal>

            <Reveal delay={0.15} className="flex items-start gap-4">
              <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15" aria-hidden="true">
                <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <path d="M8 14s5-4.2 5-8A5 5 0 0 0 3 6c0 3.8 5 8 5 8z" />
                  <circle cx="8" cy="6" r="1.8" />
                </svg>
              </span>
              <div>
                <p className="label">Based in</p>
                <p className="mt-1 text-lg">{profile.location}</p>
              </div>
            </Reveal>
          </div>

          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: EASE }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
