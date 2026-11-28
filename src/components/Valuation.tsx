import { valuationVision } from "@/lib/site";
import { Reveal } from "@/components/ui";

export function Valuation() {
  return (
    <section id="valuation" className="relative overflow-hidden bg-black py-24 sm:py-32" aria-labelledby="valuation-title">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, index) => (
          <span
            key={index}
            className="particle"
            style={{
              left: `${(index * 53) % 100}%`,
              top: `${(index * 37) % 100}%`,
              animationDelay: `${index * 0.2}s`,
            }}
          />
        ))}
      </div>
      <div className="shell relative">
        <Reveal>
          <p className="text-[0.72rem] font-semibold tracking-[0.28em] text-azure uppercase">09 — A founding vision</p>
          <h2 id="valuation-title" className="mt-4 max-w-4xl text-[clamp(2.2rem,5vw,4rem)] font-medium leading-[1.05] tracking-[-0.045em]">
            {valuationVision.headline}
          </h2>
        </Reveal>
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[auto_1fr]">
          <Reveal>
            <p className="gradient-text font-serif text-[clamp(5.5rem,16vw,11rem)] leading-none tracking-[-0.06em]">
              {valuationVision.figure}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="flex items-center gap-6">
              <PeopleGlobe />
              <p className="max-w-xl text-lg leading-relaxed text-mist">{valuationVision.statement}</p>
            </div>
            <p className="mt-6 max-w-2xl rounded-3xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm leading-relaxed text-white/80">
              {valuationVision.caveat}
            </p>
          </Reveal>
        </div>
        <p className="mt-14 font-serif text-[clamp(1.8rem,4vw,3rem)] leading-tight text-white">
          {valuationVision.close}
        </p>
      </div>
    </section>
  );
}

function PeopleGlobe() {
  return (
    <svg viewBox="0 0 180 180" className="h-36 w-36 shrink-0" aria-hidden="true">
      <circle cx="90" cy="90" r="46" fill="none" stroke="#9ec5ff" strokeWidth="1.2" />
      <ellipse cx="90" cy="90" rx="20" ry="46" fill="none" stroke="#7ee7ff" strokeOpacity="0.7" />
      <path d="M44 90h92M54 70h72M54 110h72" fill="none" stroke="#9ec5ff" strokeOpacity="0.5" />
      {[
        [28, 78],
        [150, 70],
        [24, 120],
        [154, 124],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <circle cx="0" cy="0" r="5" fill="#eef3ff" />
          <path d="M-8 18c1-8 15-8 16 0" fill="none" stroke="#eef3ff" strokeWidth="1.4" />
          <line x1="0" y1="6" x2={90 - x} y2={90 - y} stroke="rgba(196,181,253,0.45)" />
        </g>
      ))}
    </svg>
  );
}
