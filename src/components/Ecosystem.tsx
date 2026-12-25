"use client";

import { useState } from "react";
import {
  AudioLines,
  BookOpenCheck,
  BrainCircuit,
  Newspaper,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { Reveal, SectionHeading } from "@/components/ui";

const modules = [
  {
    id: "ap-live",
    tab: "AP Live",
    label: "Primary Engine",
    title: "AP Live Service",
    icon: AudioLines,
    accent: "from-[#ff88c8] via-[#9c78ff] to-[#69d8ff]",
    overview:
      "The main live-engagement, creator-community, and local service-discovery platform.",
    how:
      "Handles user onboarding, profile/KYC, live audio and video rooms, and local service discovery—including electricians, plumbers, laborers, and technical support—in one workflow.",
    track: "V0.7 baseline core → V0.8 stability, safety controls, host handover, and smart assistance → V0.9 ecosystem integration.",
    economy:
      "Ledger-based wallet, proposed fee and tax parameters subject to CA and legal verification, and payout flows guarded by fraud and abuse checks.",
  },
  {
    id: "gyan-sultanat",
    tab: "Gyan Sultanat",
    label: "Learning & Regional Support",
    title: "Gyan Sultanat",
    icon: BookOpenCheck,
    accent: "from-[#ffd66b] via-[#ff9f76] to-[#e986ff]",
    overview:
      "A multi-learning, training, and regional exam-support module.",
    how:
      "Provides structured courses, practice sets, and regional content starting with Assamese, Hindi, and English, with broader multilingual expansion phased later.",
    track:
      "Learner profiles, milestone tracking, and portfolio views connect verified partners and internship opportunities.",
    economy:
      "Operates under explicit data-consent, privacy, and moderation rules.",
  },
  {
    id: "gyan-mind",
    tab: "Gyan Mind",
    label: "Shared Logic & Sync",
    title: "Gyan Mind",
    icon: BrainCircuit,
    accent: "from-[#79d7ff] via-[#6ca8ff] to-[#b78cff]",
    overview:
      "The shared logic, progress, and synchronization layer across the ecosystem.",
    how:
      "Learner and question layers, level and milestone engines, safety and audit sync, plus experimental avatar and media R&D.",
    track:
      "Keeps session and event metrics, agency, host and staff tracking, and audit logs on a consistent schema.",
    economy:
      "Designed without opaque or manipulative room mechanics.",
  },
  {
    id: "ap-media",
    tab: "AP Media",
    label: "News & Knowledge",
    title: "AP Media",
    icon: Newspaper,
    accent: "from-[#86f5c3] via-[#58c8ff] to-[#9c89ff]",
    overview:
      "A multi-ecosystem news and knowledge prototype.",
    how:
      "Ingests licensed or permitted feeds and original reporting with source attribution and phased localization.",
    track:
      "Clearly labels human reporting, automated content, and avatar briefings.",
    economy:
      "Pairs news cards with nature and ecosystem explainers.",
  },
] as const;

export function Ecosystem() {
  const [active, setActive] = useState(0);
  const module = modules[active];
  const Icon = module.icon;

  return (
    <section
      id="ecosystem"
      className="scroll-mt-24 overflow-hidden bg-[#070914] py-24 sm:py-32"
      aria-labelledby="ecosystem-title"
    >
      <div className="shell">
        <Reveal>
          <SectionHeading
            id="ecosystem-title"
            eyebrow="03 — Ecosystem"
            title="One connected ecosystem. Four focused engines."
            description="Explore the platforms being developed across live engagement, learning, shared intelligence, and trusted knowledge."
          />
        </Reveal>

        <Reveal delay={0.08} className="mt-10">
          <div
            className="grid gap-2 rounded-[24px] border border-white/10 bg-white/[0.035] p-2 sm:grid-cols-4"
            role="tablist"
            aria-label="Ecosystem modules"
          >
            {modules.map((item, index) => {
              const TabIcon = item.icon;
              const on = active === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls={`ecosystem-panel-${item.id}`}
                  onClick={() => setActive(index)}
                  className={`flex min-h-14 items-center gap-3 rounded-2xl px-4 text-left text-sm font-semibold transition ${
                    on
                      ? "bg-white text-[#101624] shadow-[0_12px_35px_rgba(0,0,0,0.24)]"
                      : "text-white/65 hover:bg-white/8 hover:text-white"
                  }`}
                >
                  <TabIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {item.tab}
                </button>
              );
            })}
          </div>

          <div
            id={`ecosystem-panel-${module.id}`}
            role="tabpanel"
            className="mt-5 grid gap-5 lg:grid-cols-[0.82fr_1.18fr]"
            style={{ perspective: "1400px" }}
          >
            <div className="ecosystem-stage relative min-h-[390px] overflow-hidden rounded-[32px] border border-white/10 bg-[#0b0d19] p-6 sm:p-8">
              <div className={`absolute inset-0 bg-gradient-to-br ${module.accent} opacity-[0.13]`} />
              <div className="ecosystem-orbit absolute inset-0" aria-hidden="true" />
              <div className="relative z-10 flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-white/15 bg-black/20 px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-white/75 uppercase">
                    {module.label}
                  </span>
                  <Sparkles className="h-5 w-5 text-white/60" aria-hidden="true" />
                </div>

                <div className="ecosystem-core mx-auto grid h-44 w-44 place-items-center rounded-[44px] border border-white/20 bg-white/[0.09] shadow-[0_35px_90px_rgba(0,0,0,0.38)] sm:h-52 sm:w-52">
                  <div className="text-center">
                    <Icon className="mx-auto h-12 w-12 text-white" strokeWidth={1.35} aria-hidden="true" />
                    <p className="mt-4 text-sm font-semibold tracking-wide">{module.tab}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-white/55">
                  <span className="h-2 w-2 rounded-full bg-[#7ee7a8] shadow-[0_0_12px_#7ee7a8]" />
                  Ecosystem module
                </div>
              </div>
            </div>

            <article className="glass-card rounded-[32px] p-6 sm:p-8">
              <p className="text-xs tracking-[0.22em] text-lagoon uppercase">{module.title}</p>
              <h3 className="mt-4 max-w-xl text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
                {module.overview}
              </h3>
              <div className="mt-8 grid gap-3">
                <InfoRow icon={ArrowUpRight} title="How it works" text={module.how} />
                <InfoRow icon={Icon} title="Release & scope" text={module.track} />
                <InfoRow icon={ShieldCheck} title="Controls" text={module.economy} />
              </div>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function InfoRow({
  icon: Icon,
  title,
  text,
}: {
  icon: typeof ArrowUpRight;
  title: string;
  text: string;
}) {
  return (
    <div className="grid grid-cols-[44px_1fr] gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-4">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/8 text-lagoon">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <div>
        <p className="text-xs font-semibold tracking-[0.12em] text-white/55 uppercase">{title}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-mist">{text}</p>
      </div>
    </div>
  );
}
