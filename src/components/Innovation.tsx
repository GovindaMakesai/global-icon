"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { useReducedMotion } from "framer-motion";
import { Blocks, Lightbulb, Workflow } from "lucide-react";
import { innovation } from "@/lib/site";
import { Reveal, SectionHeading } from "@/components/ui";

const stages = [
  { title: "Idea", text: "A question worth building." },
  { title: "System", text: "Research, structure, and design." },
  { title: "Product", text: "Software people can use." },
];

const cardIcons = [Lightbulb, Workflow, Blocks];

export function Innovation() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => {
      setActive((value) => (value + 1) % stages.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [reduce]);

  return (
    <section id="innovation" className="scroll-mt-24 bg-[#070b16] py-24 sm:py-32" aria-labelledby="innovation-title">
      <div className="shell">
        <Reveal>
          <SectionHeading
            id="innovation-title"
            eyebrow={innovation.eyebrow}
            title={innovation.title}
            description={innovation.description}
          />
        </Reveal>

        <Reveal className="mt-12">
          <div className="glass-card rounded-[28px] p-6 sm:p-8">
            <p className="text-xs tracking-[0.22em] text-azure uppercase">From idea to product</p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {stages.map((stage, index) => {
                const on = index === active;
                return (
                  <button
                    key={stage.title}
                    type="button"
                    onClick={() => setActive(index)}
                    className={`rounded-2xl border px-4 py-5 text-left transition ${
                      on
                        ? "border-[#7ee7ff]/50 bg-white/10"
                        : "border-white/10 bg-white/[0.03] hover:border-white/25"
                    }`}
                    aria-pressed={on}
                  >
                    <span className="text-xs text-white/50">0{index + 1}</span>
                    <span className="mt-3 block text-xl font-medium">{stage.title}</span>
                    <span className="mt-2 block text-sm text-mist">{stage.text}</span>
                    <span
                      className="mt-5 block h-1 rounded-full bg-white/10"
                      aria-hidden="true"
                    >
                      <span
                        className={`block h-full rounded-full bg-gradient-to-r from-[#9ec5ff] to-[#7ee7ff] ${on ? "w-full" : "w-1/4"}`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#05070e] p-4">
              <div className="flex items-center gap-2 text-xs text-white/50">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff8d7a]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#ffd27a]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#7ee7a8]" />
                <span className="ml-2">Concept preview · {stages[active].title}</span>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className={`rounded-xl border border-white/10 p-4 ${active === 0 ? "bg-white/10" : "opacity-50"}`}>
                  <p className="text-sm text-lagoon">Spark</p>
                  <p className="mt-2 text-sm text-mist">An unresolved human problem.</p>
                </div>
                <div className={`rounded-xl border border-dashed border-white/15 p-4 ${active === 1 ? "bg-white/10" : "opacity-50"}`}>
                  <p className="text-sm text-iris">Structure</p>
                  <div className="mt-3 space-y-2">
                    <div className="h-2 w-4/5 rounded bg-white/20" />
                    <div className="h-2 w-3/5 rounded bg-white/10" />
                  </div>
                </div>
                <div className={`rounded-xl border border-white/10 p-4 ${active === 2 ? "bg-white/10" : "opacity-50"}`}>
                  <p className="text-sm">Product surface</p>
                  <div className="mt-3 h-16 rounded-lg bg-gradient-to-br from-[#2450ff]/40 to-[#7ee7ff]/20" />
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 lg:grid-cols-3" style={{ perspective: "1200px" }}>
          {innovation.cards.map((card, index) => (
            <TiltCard key={card.title} title={card.title} text={card.text} icon={cardIcons[index] ?? Lightbulb} />
          ))}
        </div>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {innovation.work.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm text-mist">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-lagoon" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function TiltCard({
  title,
  text,
  icon: Icon,
}: {
  title: string;
  text: string;
  icon: typeof Lightbulb;
}) {
  const reduce = useReducedMotion();

  function onMove(event: MouseEvent<HTMLElement>) {
    if (reduce) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const node = event.currentTarget;
    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    node.style.transform = `rotateX(${(py - 0.5) * -8}deg) rotateY(${(px - 0.5) * 10}deg) translateY(-4px)`;
  }

  return (
    <article
      onMouseMove={onMove}
      onMouseLeave={(event) => {
        event.currentTarget.style.transform = "";
      }}
      className="glass-card gradient-ring rounded-[28px] p-6 transition duration-200"
      style={{ transformStyle: "preserve-3d" }}
    >
      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/8 text-lagoon">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <h3 className="mt-6 text-2xl font-medium tracking-tight">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-mist">{text}</p>
    </article>
  );
}
