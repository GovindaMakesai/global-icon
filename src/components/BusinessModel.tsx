import { businessModel } from "@/lib/site";
import { Reveal, SectionHeading } from "@/components/ui";

export function BusinessModel() {
  return (
    <section id="model" className="scroll-mt-24 bg-[#eef1f7] py-24 text-paper-ink sm:py-32" aria-labelledby="model-title">
      <div className="shell">
        <Reveal>
          <SectionHeading
            id="model-title"
            eyebrow={businessModel.eyebrow}
            title={businessModel.title}
            description={businessModel.description}
            tone="light"
          />
        </Reveal>
        <ol className="mt-12 grid gap-4 md:grid-cols-5">
          {businessModel.steps.map((step, index) => (
            <li key={step} className="relative rounded-[28px] bg-white p-5 shadow-[0_16px_40px_rgba(16,22,36,0.05)]">
              <span className="text-xs font-semibold tracking-[0.18em] text-[#3c5f98] uppercase">
                0{index + 1}
              </span>
              <p className="mt-4 text-lg font-medium leading-snug">{step}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-[#4b5872]">{businessModel.note}</p>
      </div>
    </section>
  );
}
