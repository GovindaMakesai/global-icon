import type { ReactNode } from "react";

export function LegalShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="bg-paper px-6 pt-32 pb-24 text-paper-ink">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.22em] text-[#3c5f98] uppercase">
          Global Icon Private Limited
        </p>
        <h1 className="mt-4 text-4xl font-medium tracking-tight sm:text-5xl">{title}</h1>
        <div className="mt-8 space-y-4 text-base leading-relaxed text-[#243049] [&_h2]:pt-4 [&_h2]:text-xl [&_h2]:font-medium [&_h2]:text-[#101624]">
          {children}
        </div>
      </div>
    </article>
  );
}
