"use client";

import { ArrowUpRight } from "lucide-react";
import { brands } from "@/lib/site";
import { Reveal, SectionHeading } from "@/components/ui";

export function Brands() {
  return (
    <section
      id="brands"
      className="scroll-mt-24 bg-[#f4f6fb] py-24 text-[#101624] sm:py-32"
      aria-labelledby="brands-title"
    >
      <div className="shell">
        <Reveal>
          <SectionHeading
            id="brands-title"
            eyebrow="03 — Portfolio"
            title="Brands under Global Icon."
            description="A connected family of services, products, education, media, and community platforms."
            tone="light"
          />
        </Reveal>

        <Reveal delay={0.08} className="mt-10">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {brands.map((brand, index) => (
              <li
                key={brand}
                className="group flex min-h-28 items-end justify-between rounded-[24px] border border-[#101624]/10 bg-white p-5 shadow-[0_16px_45px_rgba(16,22,36,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#3c5f98]/25 hover:shadow-[0_22px_55px_rgba(16,22,36,0.09)]"
              >
                <div>
                  <span className="text-[10px] font-semibold tracking-[0.18em] text-[#5d6f91] uppercase">
                    Brand {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 max-w-[13rem] text-xl font-medium leading-tight tracking-[-0.02em]">
                    {brand}
                  </h3>
                </div>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#101624]/10 text-[#1d4f86] transition group-hover:bg-[#101624] group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
