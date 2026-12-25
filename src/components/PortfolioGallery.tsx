"use client";

import Image from "next/image";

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

export function PortfolioGallery() {
  return (
    <div className="mt-14">
      <h3 className="mb-5 text-2xl font-medium tracking-tight">Inside Global Icon</h3>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {gallery.map((item) => (
          <figure
            key={item.src}
            className="mb-4 break-inside-avoid overflow-hidden rounded-3xl border border-[#101624]/10 bg-white shadow-[0_12px_35px_rgba(16,22,36,0.06)]"
          >
            <Image src={item.src} alt={item.alt} width={1200} height={800} className="h-auto w-full" />
          </figure>
        ))}
      </div>
    </div>
  );
}
