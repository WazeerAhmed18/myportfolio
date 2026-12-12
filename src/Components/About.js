"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { about, profile } from "@/data/portfolio";
import avatar from "@/assets/snap-avatar.png";
import SectionHeader from "./ui/SectionHeader";
import { Reveal, EASE } from "./ui/Reveal";

/** Each word brightens as the paragraph scrolls through the viewport. */
function ScrubText({ text }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="text-[clamp(1.2rem,1.9vw,1.55rem)] font-medium leading-[1.4] tracking-[-0.015em]">
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} word={word} />
      ))}
    </p>
  );
}

function Word({ progress, range, word }) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  const highlight = /voice|dashboard|calendar|instant|truth/i.test(word);
  return (
    <motion.span aria-hidden="true" style={{ opacity }} className={`mr-[0.25em] inline-block ${highlight ? "text-accent" : ""}`}>
      {word}
    </motion.span>
  );
}

function Portrait() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const ring = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const lift = useTransform(scrollYProgress, [0, 1], [16, -16]);

  return (
    <div ref={ref} className="relative overflow-hidden rounded-[28px] border border-line bg-surface">
      <div className="relative aspect-[4/5]">
        <div className="dot-grid absolute inset-0" aria-hidden="true" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_58%,rgb(var(--accent)/0.16),transparent_62%)]" aria-hidden="true" />
        <motion.svg style={{ rotate: ring }} viewBox="0 0 200 200" className="absolute left-1/2 top-[46%] w-[86%] -translate-x-1/2 -translate-y-1/2 text-fg/30" aria-hidden="true">
          <defs>
            <path id="about-ring" d="M100,100 m-84,0 a84,84 0 1,1 168,0 a84,84 0 1,1 -168,0" />
          </defs>
          <text className="fill-current font-mono text-[8.5px] uppercase tracking-[0.34em]">
            <textPath href="#about-ring">React · Next.js · TypeScript · Node.js · Real-time · Chennai ·</textPath>
          </text>
        </motion.svg>
        <motion.div style={{ y: lift }} className="absolute inset-x-[8%] bottom-[72px] top-[7%]">
          <motion.div
            className="relative h-full w-full"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, ease: EASE }}
          >
            <span className="absolute bottom-[-1%] left-1/2 h-[4%] w-[58%] -translate-x-1/2 rounded-[50%] bg-fg/20 blur-md" aria-hidden="true" />
            <Image
              src={avatar}
              alt="3D avatar of Wazeer Ahmed sitting in an office chair, working on a laptop"
              fill
              sizes="(min-width: 1024px) 34vw, (min-width: 640px) 70vw, 90vw"
              className="object-contain object-bottom"
            />
          </motion.div>
        </motion.div>
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-xl border border-line bg-bg/80 px-4 py-2.5 backdrop-blur-md">
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted">{profile.location.split(",").slice(-2).join(",").trim()}</span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-accent">{profile.title}</span>
        </div>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative border-t border-line py-20 sm:py-28" aria-labelledby="about-title">
      <div className="shell">
        <SectionHeader index="01" kicker="About" id="about-title" title="Interfaces people trust," accent="and the systems behind them." />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4 lg:col-start-1">
            <div className="lg:sticky lg:top-24">
              <Portrait />
            </div>
          </Reveal>

          <div className="lg:col-span-8 lg:pl-6">
            <ScrubText text={about.lead} />

            <div className="mt-10 grid gap-6 text-muted md:grid-cols-2">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <p className="leading-relaxed">{p}</p>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-10 grid grid-cols-3 overflow-hidden rounded-2xl border border-line bg-surface">
              {about.facts.map((f, i) => (
                <div key={f.label} className={`p-4 sm:p-5 ${i > 0 ? "border-l border-line" : ""}`}>
                  <div className="text-xl font-semibold tracking-tight sm:text-2xl">{f.value}</div>
                  <div className="label mt-1 !text-[10px] sm:!text-[11px]">{f.label}</div>
                </div>
              ))}
            </Reveal>

            <h3 className="label mt-14">How I build</h3>
            <ol className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
              {about.principles.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 0.08} className="group bg-surface p-5 transition-colors duration-300 hover:bg-raised">
                  <span className="font-mono text-[11px] text-accent">0{i + 1}</span>
                  <h4 className="mt-3 font-medium tracking-tight">{p.title}</h4>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">{p.body}</p>
                </Reveal>
              ))}
            </ol>

            <Reveal className="mt-10 flex flex-wrap items-center gap-2">
              <span className="label mr-2">Currently into</span>
              {about.interests.map((x) => (
                <span key={x} className="chip transition-colors hover:border-accent/50 hover:text-accent">
                  {x}
                </span>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
