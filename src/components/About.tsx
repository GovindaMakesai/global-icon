import { about, company } from "@/lib/site";
import { Reveal, SectionHeading } from "@/components/ui";

export function About() {
  return (
    <section id="about" className="paper scroll-mt-24 bg-paper py-24 text-paper-ink sm:py-32" aria-labelledby="about-title">
      <div className="shell grid items-start gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <SectionHeading
            id="about-title"
            eyebrow={about.eyebrow}
            title={about.title}
            description={about.body}
            tone="light"
          />
          <p className="mt-8 font-serif text-3xl leading-tight text-[#1d4f86] sm:text-4xl">
            {company.tagline}
          </p>
          <p className="mt-3 text-sm tracking-wide text-[#4b5872]">{company.altTagline}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <ul className="grid gap-3">
            {about.focuses.map((item) => (
              <li key={item} className="rounded-2xl border border-[#101624]/8 bg-white px-4 py-3 text-sm leading-relaxed text-[#243049] shadow-[0_10px_30px_rgba(16,22,36,0.04)]">
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
