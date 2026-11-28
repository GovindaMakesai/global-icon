import { gyanSultanat } from "@/lib/site";
import { Reveal, SectionHeading, Status } from "@/components/ui";

export function GyanSultanat() {
  return (
    <section id="gyan-sultanat" className="scroll-mt-24 bg-[#080d18] py-24 sm:py-32" aria-labelledby="sultanat-title">
      <div className="shell grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <Status tone="dev">In Development</Status>
          <div className="mt-6">
            <p className="text-[0.72rem] font-semibold tracking-[0.28em] text-azure uppercase">
              {gyanSultanat.brand}
            </p>
            <SectionHeading
              id="sultanat-title"
              eyebrow={gyanSultanat.eyebrow}
              title={gyanSultanat.title}
              description={gyanSultanat.description}
            />
          </div>
          <p className="mt-6 max-w-xl rounded-2xl border border-amber-100/20 bg-amber-100/10 px-4 py-4 text-sm leading-relaxed text-amber-50">
            {gyanSultanat.stance}
          </p>
          <ol className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {gyanSultanat.journey.map((step, index) => (
              <li key={step} className="rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-4">
                <span className="text-xs text-lagoon">0{index + 1}</span>
                <span className="mt-2 block text-sm font-medium">{step}</span>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal delay={0.08}>
          <NeuralJourney />
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {gyanSultanat.areas.map((area) => (
              <li key={area} className="text-sm text-mist">
                {area}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function NeuralJourney() {
  return (
    <svg viewBox="0 0 520 420" className="w-full" role="img" aria-label="Illustrated neural network suggesting a learning journey">
      <defs>
        <radialGradient id="brainGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#243056" />
          <stop offset="100%" stopColor="#080d18" />
        </radialGradient>
      </defs>
      <rect width="520" height="420" rx="28" fill="url(#brainGlow)" />
      <g fill="none" stroke="#9ec5ff" strokeWidth="1.2" opacity="0.85">
        <path className="dash-flow" d="M90 210 C150 120, 210 120, 260 210 S370 300, 430 200" />
        <path className="dash-flow" d="M80 160 C160 180, 200 250, 280 230 S390 140, 450 170" />
        <path className="dash-flow" d="M110 280 C180 250, 240 300, 320 250 S400 230, 450 260" />
      </g>
      {[
        [120, 180],
        [190, 140],
        [250, 220],
        [320, 160],
        [390, 210],
        [160, 270],
        [300, 280],
        [430, 150],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r="10" fill="#10182c" stroke="#7ee7ff" />
          <circle cx={cx} cy={cy} r="3" fill="#eef3ff" />
        </g>
      ))}
      <text x="36" y="48" fill="#9ec5ff" fontSize="13" letterSpacing="2">
        LEARNING JOURNEY
      </text>
    </svg>
  );
}
