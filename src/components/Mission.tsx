import { mission } from "@/lib/site";
import { Reveal } from "@/components/ui";

export function Mission() {
  return (
    <section id="mission" className="scroll-mt-24 bg-paper py-24 text-paper-ink sm:py-32" aria-labelledby="mission-heading">
      <div className="shell">
        <Reveal>
          <p className="text-[0.72rem] font-semibold tracking-[0.28em] text-[#3c5f98] uppercase">{mission.eyebrow}</p>
          <h2 id="mission-heading" className="mt-4 max-w-3xl text-[clamp(2.1rem,4.6vw,3.6rem)] font-medium leading-[1.05] tracking-[-0.045em]">
            Vision, mission, and the way we intend to work.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <article className="rounded-[28px] bg-[#101624] p-8 text-white">
            <p className="text-xs tracking-[0.22em] text-azure uppercase">Vision</p>
            <p className="mt-4 font-serif text-3xl leading-snug sm:text-4xl">{mission.vision}</p>
          </article>
          <article className="rounded-[28px] border border-[#101624]/10 bg-white p-8">
            <p className="text-xs tracking-[0.22em] text-[#3c5f98] uppercase">Mission</p>
            <p className="mt-4 text-2xl leading-snug font-medium">{mission.mission}</p>
          </article>
        </div>
        <h3 className="mt-14 text-sm font-semibold tracking-[0.22em] text-[#3c5f98] uppercase">Values</h3>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {mission.values.map((value, index) => (
            <li key={value} className="rounded-3xl border border-[#101624]/10 bg-white px-5 py-6">
              <span className="text-xs text-[#66738c]">0{index + 1}</span>
              <p className="mt-3 text-xl font-medium tracking-tight">{value}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
