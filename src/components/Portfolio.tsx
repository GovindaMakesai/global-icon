import Image from "next/image";
import { brands, company, serviceOffers } from "@/lib/site";
import { Reveal, SectionHeading } from "@/components/ui";

const gallery = [
  { src: "/brand/ap-logo.png", alt: "AP Services logo, multiple services, one standard" },
  { src: "/brand/company-profile.png", alt: "Global Icon company profile, registration details and head office" },
  { src: "/brand/recognition.png", alt: "DPIIT certificate of recognition and Global Icon brands" },
  { src: "/brand/doorstep-services.png", alt: "AP Services doorstep services" },
  { src: "/brand/marketing.png", alt: "AP Services digital marketing services" },
  { src: "/brand/web-services.png", alt: "Global Icon website development services" },
  { src: "/brand/technology.png", alt: "AP Services technology and website offerings" },
  { src: "/brand/founder.png", alt: "Global Icon founder profile" },
  { src: "/brand/registration.png", alt: "Global Icon registration and director profile" },
  { src: "/brand/network-sneha.png", alt: "AP Services network profile" },
  { src: "/brand/network-sakshi.png", alt: "AP Services creator profile" },
  { src: "/brand/network-anjali.png", alt: "AP Services influencer profile" },
  { src: "/brand/network-team.png", alt: "AP Services team profiles" },
  { src: "/brand/income-policy.png", alt: "Global Icon income policy graphic" },
];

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

        <div className="mt-14">
          <h3 className="text-2xl font-medium tracking-tight">Brands under Global Icon</h3>
          <ul className="mt-5 flex flex-wrap gap-2">
            {brands.map((brand) => (
              <li key={brand} className="rounded-full bg-[#101624] px-4 py-2 text-sm text-white">
                {brand}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 columns-1 gap-4 sm:columns-2">
          {gallery.map((item) => (
            <figure key={item.src} className="mb-4 break-inside-avoid overflow-hidden rounded-3xl border border-[#101624]/10 bg-white">
              <Image src={item.src} alt={item.alt} width={1200} height={800} className="h-auto w-full" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
