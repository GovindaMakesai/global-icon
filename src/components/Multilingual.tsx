"use client";

import { useEffect, useRef, useState } from "react";
import { languages, multilingual } from "@/lib/site";
import { CountUp, Reveal, SectionHeading, Status } from "@/components/ui";

export function Multilingual() {
  const [start, setStart] = useState(false);
  const countRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = countRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStart(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="languages" className="scroll-mt-24 bg-[#0a1020] py-24 sm:py-32" aria-labelledby="languages-title">
      <div className="shell">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <Globe />
          </Reveal>
          <div>
            <Reveal>
              <p className="text-[0.72rem] font-semibold tracking-[0.28em] text-azure uppercase">
                {multilingual.brand}
              </p>
              <SectionHeading
                id="languages-title"
                eyebrow={multilingual.eyebrow}
                title={multilingual.title}
                description={multilingual.description}
              />
            </Reveal>
            <Reveal delay={0.05} className="mt-8">
              <div ref={countRef} className="inline-flex flex-col">
                <p className="font-serif text-7xl leading-none tracking-[-0.05em] text-white sm:text-8xl">
                  <CountUp to={multilingual.target} start={start} suffix="+" />
                </p>
                <p className="mt-2 text-sm tracking-[0.18em] text-azure uppercase">{multilingual.targetLabel}</p>
              </div>
              <div className="mt-4">
                <Status tone="dev">Development target</Status>
              </div>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-mist">{multilingual.caveat}</p>
            </Reveal>
          </div>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {languages.map((language) => (
            <li key={language.name} className="glass-card rounded-2xl px-4 py-4">
              <p className="script text-lg leading-tight">{language.native}</p>
              <p className="mt-1 text-xs tracking-wide text-white/55">{language.name}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-white/45">
          A sample of the languages in view. The full target set is not built yet.
        </p>
      </div>
    </section>
  );
}

function Globe() {
  const nodes = [
    [200, 48],
    [318, 92],
    [352, 200],
    [300, 318],
    [120, 330],
    [58, 210],
    [96, 100],
    [230, 250],
  ];
  return (
    <svg viewBox="0 0 400 400" className="mx-auto w-full max-w-md" role="img" aria-label="Illustrated globe with connected language nodes">
      <defs>
        <radialGradient id="ocean" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#1a2b55" />
          <stop offset="100%" stopColor="#070c18" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="168" fill="none" stroke="rgba(158,197,255,0.2)" />
      <circle cx="200" cy="200" r="132" fill="url(#ocean)" stroke="#9ec5ff" strokeWidth="1.2" />
      <g className="globe-spin" fill="none" stroke="rgba(126,231,255,0.55)" strokeWidth="1">
        <ellipse cx="200" cy="200" rx="52" ry="132" />
        <ellipse cx="200" cy="200" rx="100" ry="132" />
        <path d="M68 200h264" />
        <path d="M86 150h228" />
        <path d="M86 250h228" />
      </g>
      {nodes.map(([x, y], index) => (
        <g key={`${x}-${y}`}>
          <line x1="200" y1="200" x2={x} y2={y} stroke="rgba(196,181,253,0.45)" />
          <circle cx={x} cy={y} r={index === 7 ? 6 : 5} fill="#7ee7ff" />
        </g>
      ))}
    </svg>
  );
}
