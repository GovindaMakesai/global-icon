import Image from "next/image";
import { company, serviceOffers } from "@/lib/site";
import { Reveal, SectionHeading } from "@/components/ui";

const facts = [
  ["Founded", company.founded],
  ["Incorporated", company.incorporated],
  ["Head office", company.office],
  ["GSTIN", company.gstin],
  ["UDYAM", company.udyam],
  ["PAN", company.pan],
  ["TAN", company.tan],
  ["DPIIT", `${company.dpiit}, valid until ${company.dpiitValidUntil}`],
];

export function Portfolio() {
  return (
    <section id="services" className="scroll-mt-24 bg-paper py-24 text-paper-ink sm:py-32" aria-labelledby="services-title">
      <div className="shell">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              id="services-title"
              eyebrow="AP Services"
              title="Multiple services. One standard."
              description="AP Services is a Global Icon brand for doorstep work, digital marketing, websites and business growth. These are company offerings, not personal side projects."
              tone="light"
            />
            <Image
              src="/brand/ap-logo.png"
              alt="AP Services logo, multiple services, one standard"
              width={240}
              height={120}
              className="h-auto w-36 rounded-xl sm:w-48"
            />
          </div>
        </Reveal>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {serviceOffers.map((item) => (
            <li key={item} className="rounded-2xl border border-[#101624]/10 bg-white px-4 py-4 text-sm">
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-14">
          <h3 className="text-2xl font-medium tracking-tight">Company record</h3>
          <dl className="mt-6 grid gap-3 sm:grid-cols-2">
            {facts.map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-white px-4 py-4">
                <dt className="text-xs font-semibold tracking-[0.16em] text-[#3c5f98] uppercase">{label}</dt>
                <dd className="mt-2 text-sm leading-relaxed">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-[#3d4860]">
            Websites:{" "}
            {company.websites.map((site, index) => (
              <span key={site}>
                {index > 0 ? " · " : null}
                <a href={site} className="font-semibold text-[#1d4f86]" target="_blank" rel="noopener noreferrer">
                  {site.replace("https://", "")}
                </a>
              </span>
            ))}
          </p>
        </div>

      </div>
    </section>
  );
}
