"use client";

import { useState } from "react";
import { capabilities, projects } from "@/lib/site";
import { Reveal, SectionHeading, Status } from "@/components/ui";

const toneFor = {
  "Active platform": "live",
  "In development": "dev",
  "Selected engineering work": "note",
} as const;

export function Portfolio() {
  const [active, setActive] = useState<(typeof capabilities)[number]["id"]>("frontend");
  const current = capabilities.find((group) => group.id === active) ?? capabilities[0];

  return (
    <section id="portfolio" className="scroll-mt-24 bg-paper py-24 text-paper-ink sm:py-32" aria-labelledby="portfolio-title">
      <div className="shell">
        <Reveal>
          <SectionHeading
            id="portfolio-title"
            eyebrow="Engineering"
            title="Engineering Experience & Selected Projects"
            description="AP Live is our active platform. The other names are selected engineering experience. They are not presented as products owned by Global Icon unless that is explicitly said."
            tone="light"
          />
        </Reveal>
        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <li key={project.name} className="rounded-[28px] border border-[#101624]/10 bg-white p-6 shadow-[0_16px_40px_rgba(16,22,36,0.04)]">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-xl font-medium tracking-tight">{project.name}</h3>
                <Status tone={toneFor[project.status]} surface="light">
                  {project.status}
                </Status>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#3d4860]">{project.summary}</p>
              {project.href ? (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex text-sm font-semibold text-[#1d4f86]"
                >
                  View on Google Play
                </a>
              ) : null}
            </li>
          ))}
        </ul>

        <div className="mt-16">
          <h3 className="text-2xl font-medium tracking-tight">Technical capabilities</h3>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#3d4860]">
            A working toolkit across this body of engineering. Selecting a group shows the tools in it. It is not a scorecard, and it is not a claim that every project uses every tool.
          </p>
          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Technical capabilities">
            {capabilities.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={active === group.id}
                onClick={() => setActive(group.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active === group.id
                    ? "bg-[#101624] text-white"
                    : "bg-white text-[#101624] ring-1 ring-[#101624]/10"
                }`}
              >
                {group.label}
              </button>
            ))}
          </div>
          <div className="mt-5 rounded-[28px] bg-[#101624] p-6 text-white" role="tabpanel">
            <p className="text-sm text-mist">{current.note}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {current.items.map((item) => (
                <li key={item} className="rounded-full border border-white/15 px-3 py-1.5 text-sm">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
