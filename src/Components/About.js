"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { about, profile } from "@/data/portfolio";
import avatar from "@/assets/snap-avatar.png";
import SectionLabel from "./ui/SectionLabel";
import { Reveal } from "./ui/Reveal";

/** Each word brightens as the paragraph scrolls through the viewport. */
function ScrubText({ text }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="text-[clamp(1.6rem,3.4vw,3.2rem)] font-medium leading-[1.15] tracking-tight">
      <span className="sr-only">{text}</span>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return <Word key={i} progress={scrollYProgress} range={[start, end]} word={word} />;
      })}
    </p>
  );
}

function Word({ progress, range, word }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  const highlight = /voice|dashboard|calendar|instant|truth/i.test(word);
  return (
    <span aria-hidden="true" className="relative mr-[0.25em] inline-block">
      <motion.span style={{ opacity }} className={highlight ? "font-serif font-normal italic text-signal" : ""}>
        {word}
      </motion.span>
    </span>
  );
}

export default function About() {
  const imgRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: imgRef, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [-12, 12]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 120]);

  return (
    <section id="about" className="relative py-28 sm:py-40" aria-labelledby="about-title">
      <div className="shell">
        <SectionLabel index="01">About me</SectionLabel>
        <h2 id="about-title" className="sr-only">
          About {profile.name}
        </h2>

        <div className="mt-12 max-w-6xl">
          <ScrubText text={about.lead} />
        </div>

        <div className="mt-24 grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Portrait panel */}
          <div ref={imgRef} className="relative lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/10 bg-ink-800">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(212,255,58,0.16),transparent_60%)]" />
              <motion.svg
                style={{ rotate: ringRotate }}
                viewBox="0 0 200 200"
                className="absolute left-1/2 top-[52%] w-[88%] -translate-x-1/2 -translate-y-1/2 text-paper/25"
                aria-hidden="true"
              >
                <defs>
                  <path id="ring" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
                </defs>
                <text className="fill-current font-mono text-[9px] uppercase tracking-[0.32em]">
                  <textPath href="#ring">Full stack · React · Next.js · Node.js · AI voice · Chennai ·</textPath>
                </text>
              </motion.svg>
              {/* Avatar: padded so the full figure, chair and feet clear the caption pill */}
              <motion.div style={{ y: imgY }} className="absolute inset-x-[6%] bottom-[84px] top-[6%]">
                <motion.div
                  className="relative h-full w-full"
                  initial={{ opacity: 0, y: 48, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Floor shadow breathes with the float */}
                  <motion.span
                    aria-hidden="true"
                    className="absolute bottom-[-2%] left-1/2 h-[5%] w-[62%] -translate-x-1/2 rounded-[50%] bg-black/60 blur-md"
                    animate={{ scaleX: [1, 0.9, 1], opacity: [0.7, 0.45, 0.7] }}
                    transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
                  />
                  <motion.div
                    className="relative h-full w-full"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
                  >
                    <Image
                      src={avatar}
                      alt="3D avatar of Wazeer Ahmed sitting in an office chair, working on a laptop"
                      fill
                      sizes="(min-width: 1024px) 38vw, (min-width: 640px) 80vw, 90vw"
                      className="object-contain object-bottom drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]"
                    />
                  </motion.div>
                </motion.div>
              </motion.div>
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-full border border-white/10 bg-ink/70 px-4 py-2.5 backdrop-blur-md">
                <span className="font-mono text-[11px] uppercase tracking-widest text-paper-dim">{profile.location.split(",").slice(-2).join(",")}</span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-signal">{profile.title}</span>
              </div>
            </div>
          </div>

          {/* Story + approach */}
          <div className="flex flex-col lg:col-span-6 lg:col-start-7">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.1} className="mb-6 max-w-xl text-lg leading-relaxed text-paper-dim">
                {p}
              </Reveal>
            ))}

            <Reveal className="mt-6 grid grid-cols-3 border-y border-white/10">
              {about.facts.map((f, i) => (
                <div key={f.label} className={`py-6 ${i > 0 ? "border-l border-white/10 pl-5" : ""}`}>
                  <div className="text-2xl font-semibold tracking-tight sm:text-3xl">{f.value}</div>
                  <div className="label mt-1">{f.label}</div>
                </div>
              ))}
            </Reveal>

            <h3 className="label mt-14">How I build</h3>
            <ol className="mt-4">
              {about.principles.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 0.08} className="group border-b border-white/10 py-6">
                  <div className="flex gap-6">
                    <span className="font-mono text-xs text-signal">0{i + 1}</span>
                    <div>
                      <h4 className="text-xl font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-2">
                        {p.title}
                      </h4>
                      <p className="mt-2 max-w-md text-paper-dim">{p.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>

            <Reveal className="mt-10">
              <h3 className="label">Currently into</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {about.interests.map((x) => (
                  <li key={x} className="chip transition-colors hover:border-signal/50 hover:text-signal">
                    {x}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
