"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SiGithub, SiWhatsapp } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";
import { contact, profile } from "@/data/portfolio";
import SectionHeader from "./ui/SectionHeader";
import { Reveal, EASE } from "./ui/Reveal";
import Magnetic from "./ui/Magnetic";

const socialIcons = { linkedin: FaLinkedinIn, github: SiGithub, whatsapp: SiWhatsapp };
const topics = ["Full-time role", "Freelance project", "Collaboration", "Just saying hi"];

function useLocalTime(timeZone) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone, timeZoneName: "short" });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, [timeZone]);
  return time;
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
    } catch {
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
    <div className="group rounded-2xl border border-line bg-surface p-5 transition-colors duration-300 hover:border-accent/50">
      <p className="label">Email</p>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <a href={`mailto:${contact.email}`} className="link-underline break-all text-lg font-medium tracking-tight sm:text-xl">
          {contact.email}
        </a>
        <button
          type="button"
          onClick={copy}
          className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3 font-mono text-[11px] uppercase tracking-wider transition-colors duration-300 ${
            copied ? "border-accent bg-accent text-on-accent" : "border-line text-muted hover:border-fg/40 hover:text-fg"
          }`}
          aria-label={`Copy email address ${contact.email}`}
        >
          <span aria-live="polite" className="relative inline-grid overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={copied ? "y" : "n"} className="col-start-1 row-start-1" initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={{ duration: 0.25 }}>
                {copied ? "✓ Copied" : "Copy"}
              </motion.span>
            </AnimatePresence>
          </span>
        </button>
      </div>
    </div>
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

  const field = ({ id, label, type = "text", textarea, autoComplete, placeholder }) => (
    <div>
      <label htmlFor={id} className="mb-2 block text-[13px] font-medium">
        {label}
      </label>
      {textarea ? (
        <textarea id={id} rows={5} value={form[id]} onChange={set(id)} placeholder={placeholder} className="field resize-none" aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `${id}-err` : undefined} />
      ) : (
        <input id={id} type={type} value={form[id]} onChange={set(id)} placeholder={placeholder} autoComplete={autoComplete} className="field" aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `${id}-err` : undefined} />
      )}
      <AnimatePresence>
        {errors[id] && (
          <motion.p id={`${id}-err`} className="mt-2 text-[13px] text-warm" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {errors[id]}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="rounded-[24px] border border-line bg-surface p-6 shadow-soft sm:p-8">
      <fieldset>
        <legend className="mb-3 text-[13px] font-medium">I&apos;m reaching out about</legend>
        <div className="flex flex-wrap gap-2">
          {topics.map((t) => (
            <label key={t} className="cursor-pointer">
              <input type="radio" name="topic" value={t} checked={form.topic === t} onChange={set("topic")} className="peer sr-only" />
              <span className="inline-block rounded-full border border-line px-3.5 py-1.5 text-[13px] text-muted transition-colors duration-300 hover:border-fg/40 peer-checked:border-fg peer-checked:bg-fg peer-checked:text-bg peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
                {t}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {field({ id: "name", label: "Your name", autoComplete: "name", placeholder: "Jane Doe" })}
        {field({ id: "email", label: "Your email", type: "email", autoComplete: "email", placeholder: "jane@company.com" })}
      </div>
      <div className="mt-5">{field({ id: "message", label: "Message", textarea: true, placeholder: "Tell me about the role, idea or problem…" })}</div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-xs text-[13px] text-muted" aria-live="polite">
          {status === "opened" ? "Your email app should open with the message ready to send." : "Opens your email app with everything filled in."}
        </p>
        <Magnetic strength={0.2}>
          <button type="submit" className="btn-primary group !px-6 !py-3">
            Send message
            <span className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
              →
            </span>
          </button>
        </Magnetic>
      </div>
    </form>
  );
}

export default function Contact() {
  const time = useLocalTime(profile.timezone);
  return (
    <section id="contact" className="relative overflow-hidden border-t border-line bg-raised/50 py-20 sm:py-28" aria-labelledby="contact-title">
      <div className="shell">
        <SectionHeader
          index="06"
          kicker="Contact"
          id="contact-title"
          title="Let's build"
          accent="something together."
          intro="Have a role, a product, or a gnarly real-time problem? I'd love to hear about it. The quickest way to reach me is email."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-4 lg:col-span-5">
            <Reveal>
              <CopyEmail />
            </Reveal>
            <Reveal delay={0.05}>
              <ul className="overflow-hidden rounded-2xl border border-line bg-surface">
                {contact.socials.map((s, i) => {
                  const Icon = socialIcons[s.id];
                  return (
                    <li key={s.id} className={i > 0 ? "border-t border-line" : ""}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors duration-300 hover:bg-raised">
                        <span className="flex items-center gap-3">
                          <span className="grid h-9 w-9 place-items-center rounded-full border border-line transition-colors duration-300 group-hover:border-fg group-hover:bg-fg group-hover:text-bg">
                            <Icon aria-hidden="true" size={14} />
                          </span>
                          <span className="font-medium">{s.label}</span>
                        </span>
                        <span className="flex items-center gap-2 text-[13px] text-muted transition-colors group-hover:text-fg">
                          <span className="hidden sm:inline">{s.handle}</span>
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
            <Reveal delay={0.1} className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-line bg-surface p-5">
                <p className="label">Based in</p>
                <p className="mt-2 text-[14px] leading-snug">{profile.location}</p>
              </div>
              <div className="rounded-2xl border border-line bg-surface p-5">
                <p className="label">Local time</p>
                <p className="mt-2 text-[14px] tabular-nums">{time || "—"}</p>
              </div>
            </Reveal>
          </div>

          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
