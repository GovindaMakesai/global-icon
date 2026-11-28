"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { muqaddasAi } from "@/lib/site";
import { Reveal, SectionHeading, Status } from "@/components/ui";

export function MuqaddasAI() {
  return (
    <section id="muqaddas-ai" className="relative scroll-mt-24 overflow-hidden bg-[#05070e] py-24 sm:py-32" aria-labelledby="ai-title">
      <NeuralField className="pointer-events-none absolute inset-0 h-full w-full opacity-70" />
      <div className="shell relative">
        <Reveal>
          <p className="text-[0.72rem] font-semibold tracking-[0.28em] text-azure uppercase">{muqaddasAi.brand}</p>
          <SectionHeading
            id="ai-title"
            eyebrow={muqaddasAi.eyebrow}
            title={muqaddasAi.title}
            description={muqaddasAi.description}
          />
          <div className="mt-6">
            <Status tone="dev">Ambition in development</Status>
          </div>
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-mist">{muqaddasAi.stance}</p>
        </Reveal>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {muqaddasAi.areas.map((area) => (
            <li key={area} className="glass-card gradient-ring rounded-3xl p-5">
              <p className="text-[10px] tracking-[0.18em] text-lagoon uppercase">Focus area</p>
              <h3 className="mt-3 text-lg font-medium leading-snug">{area}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function NeuralField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const nodes = Array.from({ length: 36 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00028,
      vy: (Math.random() - 0.5) * 0.00028,
    }));

    let frame = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, width * ratio);
      canvas.height = Math.max(1, height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      if (!reduce) {
        nodes.forEach((node) => {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < 0 || node.x > 1) node.vx *= -1;
          if (node.y < 0 || node.y > 1) node.vy *= -1;
        });
      }
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const dx = (nodes[i].x - nodes[j].x) * width;
          const dy = (nodes[i].y - nodes[j].y) * height;
          const distance = Math.hypot(dx, dy);
          if (distance < 150) {
            context.strokeStyle = `rgba(170, 205, 255, ${1 - distance / 150})`;
            context.beginPath();
            context.moveTo(nodes[i].x * width, nodes[i].y * height);
            context.lineTo(nodes[j].x * width, nodes[j].y * height);
            context.stroke();
          }
        }
      }
      nodes.forEach((node) => {
        context.fillStyle = "#e7f2ff";
        context.beginPath();
        context.arc(node.x * width, node.y * height, 1.8, 0, Math.PI * 2);
        context.fill();
      });
      if (!reduce && !document.hidden) frame = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [reduce]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
