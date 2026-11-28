"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Brain, GraduationCap, Sparkles } from "lucide-react";
import { hero } from "@/lib/site";
import { Magnetic } from "@/components/ui";

const particles = [
  { left: "8%", top: "22%", delay: "0s" },
  { left: "18%", top: "68%", delay: "1.2s" },
  { left: "72%", top: "18%", delay: "0.4s" },
  { left: "84%", top: "62%", delay: "2s" },
  { left: "46%", top: "30%", delay: "1.6s" },
  { left: "60%", top: "74%", delay: "0.8s" },
  { left: "30%", top: "42%", delay: "2.4s" },
  { left: "90%", top: "36%", delay: "1s" },
];

const icons = [Sparkles, GraduationCap, Brain];

export function Hero() {
  const reduce = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduce) return;
    const node = copyRef.current;
    if (!node) return;
    const onScroll = () => {
      const y = Math.min(window.scrollY, 500);
      node.style.transform = `translate3d(0, ${y * 0.08}px, 0)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reduce]);

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden" aria-labelledby="hero-title">
      <div className="absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/video/hero-poster.jpg)" }}
        />
        {!reduce && !failed ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster="/video/hero-poster.jpg"
            preload="metadata"
            onError={() => setFailed(true)}
          >
            <source src="/video/hero.mp4" type="video/mp4" />
          </video>
        ) : (
          <div className="aurora" />
        )}
        <div className="hero-shade absolute inset-0" />
        {particles.map((particle) => (
          <span
            key={`${particle.left}-${particle.top}`}
            className="particle"
            style={{ left: particle.left, top: particle.top, animationDelay: particle.delay }}
          />
        ))}
      </div>

      <div ref={copyRef} className="shell relative flex min-h-[100svh] flex-col justify-end pb-16 pt-32 sm:pb-20">
        <motion.p {...rise(0.05)} className="text-[0.72rem] font-semibold tracking-[0.32em] text-white/80 uppercase">
          {hero.eyebrow}
        </motion.p>
        <h1 id="hero-title" className="mt-5 max-w-5xl text-[clamp(2.7rem,7vw,6.1rem)] leading-[0.96] font-medium tracking-[-0.055em]">
          <motion.span className="block" {...rise(0.12)}>
            {hero.lines[0]}
          </motion.span>
          <motion.span className="block" {...rise(0.22)}>
            {hero.lines[1]}
          </motion.span>
          <motion.span className="gradient-text block" {...rise(0.32)}>
            {hero.lines[2]}
          </motion.span>
        </h1>
        <motion.p {...rise(0.42)} className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
          {hero.support}
        </motion.p>
        <motion.div {...rise(0.52)} className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Magnetic className="w-full sm:w-auto">
            <a
              href={hero.primary.href}
              className="inline-flex h-12 w-full items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-[#101624] transition hover:bg-[#e7f6ff] sm:w-auto"
            >
              {hero.primary.label}
            </a>
          </Magnetic>
          <a
            href={hero.secondary.href}
            className="inline-flex h-12 w-full items-center justify-center rounded-full border border-white/25 px-6 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto"
          >
            {hero.secondary.label}
          </a>
        </motion.div>

        <motion.ul {...rise(0.64)} className="mt-10 grid gap-3 sm:grid-cols-3">
          {hero.highlights.map((item, index) => {
            const Icon = icons[index] ?? Sparkles;
            return (
              <li key={item} className="glass-card gradient-ring flex items-center gap-3 rounded-2xl px-4 py-3">
                <Icon className="h-4 w-4 shrink-0 text-lagoon" aria-hidden="true" />
                <span className="text-sm font-medium">{item}</span>
              </li>
            );
          })}
        </motion.ul>

        <a href="#about" className="mt-10 inline-flex items-center gap-3 text-xs tracking-[0.22em] text-white/70 uppercase" aria-label="Scroll to about">
          <span className="scroll-cue" aria-hidden="true">
            <span />
          </span>
          Scroll
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
