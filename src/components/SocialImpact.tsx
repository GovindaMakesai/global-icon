"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { impactCommitment, socialImpact } from "@/lib/site";
import { CountUp, Reveal, SectionHeading, Status } from "@/components/ui";

const radius = 92;
const circumference = 2 * Math.PI * radius;

export function SocialImpact() {
  const reduce = useReducedMotion();
  const [start, setStart] = useState(false);

  return (
    <section id="vision" className="scroll-mt-24 bg-[#07060d] py-24 sm:py-32" aria-labelledby="impact-title">
      <div className="shell">
        <Reveal>
          <SectionHeading
            id="impact-title"
            eyebrow={socialImpact.eyebrow}
            title={socialImpact.title}
          />
          <p className="mt-6 max-w-3xl font-serif text-[clamp(1.8rem,4vw,3.1rem)] leading-[1.15] text-white">
            {socialImpact.secondary}
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">{socialImpact.vision}</p>
        </Reveal>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[280px_1fr]">
          <div className="relative mx-auto grid h-64 w-64 place-items-center">
            <svg viewBox="0 0 220 220" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
              <circle cx="110" cy="110" r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="12" />
              <motion.circle
                cx="110"
                cy="110"
                r={radius}
                fill="none"
                stroke="url(#impactStroke)"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={reduce ? false : { strokeDashoffset: circumference }}
                whileInView={{ strokeDashoffset: circumference * 0.1 }}
                viewport={{ once: true, amount: 0.6 }}
                onViewportEnter={() => setStart(true)}
                transition={{ duration: 1.4, ease: "easeOut" }}
              />
              <defs>
                <linearGradient id="impactStroke" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#9ec5ff" />
                  <stop offset="55%" stopColor="#c4b5fd" />
                  <stop offset="100%" stopColor="#7ee7ff" />
                </linearGradient>
              </defs>
            </svg>
            <div className="text-center">
              <p className="text-xs tracking-[0.2em] text-azure uppercase">Up to</p>
              <p className="font-serif text-6xl leading-none">
                <CountUp to={impactCommitment.percent} start={start} suffix="%" />
              </p>
            </div>
          </div>
          <div>
            <Status tone="note">Stated commitment</Status>
            <p className="mt-5 text-xl leading-relaxed text-white sm:text-2xl">{impactCommitment.statement}</p>
            <div className="mt-6 space-y-3 rounded-3xl border border-white/10 bg-white/[0.03] p-5 text-sm leading-relaxed text-mist">
              <p>{impactCommitment.basisDefinition}</p>
              <p>{impactCommitment.status}</p>
            </div>
          </div>
        </div>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {impactCommitment.themes.map((theme) => (
            <li key={theme} className="rounded-2xl border border-white/10 px-4 py-4 text-sm leading-snug">
              {theme}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
