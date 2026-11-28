"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function Magnetic({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  function onMove(event: React.MouseEvent<HTMLDivElement>) {
    const node = ref.current;
    if (!node || reduce) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = node.getBoundingClientRect();
    const x = event.clientX - (rect.left + rect.width / 2);
    const y = event.clientY - (rect.top + rect.height / 2);
    node.style.transform = `translate(${x * 0.18}px, ${y * 0.22}px)`;
  }

  function onLeave() {
    if (ref.current) ref.current.style.transform = "";
  }

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ transition: "transform 0.25s ease" }}
    >
      {children}
    </div>
  );
}

export function Status({
  children,
  tone = "dev",
  surface = "dark",
}: {
  children: ReactNode;
  tone?: "live" | "dev" | "note";
  surface?: "dark" | "light";
}) {
  const styles =
    surface === "light"
      ? {
          live: "bg-emerald-100 text-emerald-900 ring-emerald-700/20",
          dev: "bg-amber-100 text-amber-950 ring-amber-800/20",
          note: "bg-slate-200 text-slate-800 ring-slate-400/40",
        }
      : {
          live: "bg-emerald-300/15 text-emerald-100 ring-emerald-200/30",
          dev: "bg-amber-200/15 text-amber-50 ring-amber-100/30",
          note: "bg-white/10 text-white/85 ring-white/15",
        };

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[0.72rem] font-semibold tracking-[0.14em] uppercase ring-1 ${styles[tone]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {children}
    </span>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  tone = "dark",
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  return (
    <div className="max-w-3xl">
      <p
        className={`text-[0.72rem] font-semibold tracking-[0.28em] uppercase ${light ? "text-[#3c5f98]" : "text-azure"}`}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-4 text-[clamp(2.05rem,4.5vw,3.65rem)] font-medium leading-[1.05] tracking-[-0.045em] ${light ? "text-paper-ink" : "text-ink"}`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${light ? "text-[#3d4860]" : "text-mist"}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function CountUp({
  to,
  start,
  suffix = "",
}: {
  to: number;
  start: boolean;
  suffix?: string;
}) {
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start || reduce) return;
    let frame = 0;
    const began = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - began) / 1300);
      const eased = 1 - (1 - progress) ** 3;
      setValue(Math.round(to * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduce, start, to]);

  const shown = reduce && start ? to : value;

  return (
    <span>
      {shown}
      {suffix}
    </span>
  );
}

export function PrimaryLink({
  href,
  children,
  external = false,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
}) {
  return (
    <Magnetic>
      <a
        href={href}
        className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-[#101624] transition hover:bg-[#e7f6ff]"
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {children}
      </a>
    </Magnetic>
  );
}

export function SecondaryLink({
  href,
  children,
  external = false,
  light = false,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  light?: boolean;
}) {
  return (
    <a
      href={href}
      className={`inline-flex h-12 items-center justify-center rounded-full border px-6 text-sm font-semibold transition ${
        light
          ? "border-[#101624]/15 text-paper-ink hover:bg-[#101624]/5"
          : "border-white/20 text-white hover:border-white/50 hover:bg-white/8"
      }`}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      {children}
    </a>
  );
}
