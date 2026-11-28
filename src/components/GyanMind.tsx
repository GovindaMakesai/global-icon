"use client";

import { gyanMind } from "@/lib/site";
import { Reveal, SectionHeading, Status } from "@/components/ui";

const floats = [
  { label: "Lesson", value: "Adaptive path", className: "left-0 top-8" },
  { label: "Language", value: "Learner’s own", className: "right-0 top-24" },
  { label: "Practice", value: "Guided recall", className: "bottom-10 left-6" },
];

export function GyanMind() {
  return (
    <section id="gyan-mind" className="scroll-mt-24 bg-paper py-24 text-paper-ink sm:py-32" aria-labelledby="gyan-title">
      <div className="shell">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <p className="text-[0.72rem] font-semibold tracking-[0.28em] text-[#3c5f98] uppercase">
              {gyanMind.brand}
            </p>
            <SectionHeading
              id="gyan-title"
              eyebrow={gyanMind.eyebrow}
              title={gyanMind.title}
              description={gyanMind.description}
              tone="light"
            />
            <div className="mt-6">
              <Status tone="dev" surface="light">
                {gyanMind.model} · In development
              </Status>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#gyan-mind-detail"
                className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#101624] px-6 text-sm font-semibold text-white sm:w-auto"
              >
                Discover Gyan Mind
              </a>
              <a
                href="#gyan-sultanat"
                className="inline-flex h-12 w-full items-center justify-center rounded-full border border-[#101624]/15 px-6 text-sm font-semibold sm:w-auto"
              >
                Gyan Sultanat
              </a>
              <a
                href="#languages"
                className="inline-flex h-12 w-full items-center justify-center rounded-full border border-[#101624]/15 px-6 text-sm font-semibold sm:w-auto"
              >
                Languages
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative mx-auto max-w-xl">
              <div className="rounded-[28px] border border-[#101624]/10 bg-white p-4 shadow-[0_30px_80px_rgba(16,22,36,0.08)] sm:p-6">
                <div className="flex items-center justify-between text-xs text-[#66738c]">
                  <span>Learning studio · illustrative</span>
                  <span>{gyanMind.model}</span>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-[140px_1fr]">
                  <div className="rounded-2xl bg-[#101624] p-4 text-white">
                    <p className="text-xs text-white/60">Journey</p>
                    <p className="mt-3 text-sm">Discover</p>
                    <p className="mt-2 text-sm text-[#9ec5ff]">Practice</p>
                    <p className="mt-2 text-sm text-white/50">Reflect</p>
                  </div>
                  <div className="space-y-3">
                    <div className="rounded-2xl bg-[#f4f6fb] p-4">
                      <p className="text-sm font-medium">Today’s path</p>
                      <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#d9e2f2]">
                        <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#3c5f98] to-[#7eb6ff]" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-2xl border border-[#101624]/8 p-4">
                        <p className="text-xs text-[#66738c]">Concept</p>
                        <p className="mt-2 text-sm">Explain it back</p>
                      </div>
                      <div className="rounded-2xl border border-[#101624]/8 p-4">
                        <p className="text-xs text-[#66738c]">Support</p>
                        <p className="mt-2 text-sm">Teacher assist</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {floats.map((card) => (
                <div
                  key={card.label}
                  className={`absolute hidden rounded-2xl border border-white/70 bg-white/90 px-4 py-3 text-sm shadow-lg backdrop-blur md:block ${card.className}`}
                >
                  <p className="text-[10px] tracking-[0.16em] text-[#3c5f98] uppercase">{card.label}</p>
                  <p className="mt-1 font-medium">{card.value}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div id="gyan-mind-detail" className="scroll-mt-28 mt-16 rounded-[28px] border border-[#101624]/10 bg-white p-6 sm:p-10">
          <h3 className="text-2xl font-medium tracking-tight">What Model 0.7 is aiming toward</h3>
          <p className="mt-4 max-w-3xl text-[#3d4860] leading-relaxed">{gyanMind.status}</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {gyanMind.vision.map((item) => (
              <li key={item} className="rounded-2xl bg-[#f4f6fb] px-4 py-3 text-sm">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
