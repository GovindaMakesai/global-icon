import Link from "next/link";
import { company, navLinks, socialLinks, WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#04060c]">
      <div className="shell py-16 sm:py-20">
        <p className="text-[0.72rem] font-semibold tracking-[0.28em] text-azure uppercase">
          {company.brand}
        </p>
        <p className="mt-4 max-w-4xl font-serif text-[clamp(2.4rem,8vw,6.4rem)] leading-[0.92] tracking-[-0.045em] text-white">
          {company.legalName}
        </p>
        <p className="mt-6 max-w-xl text-lg text-mist">{company.tagline}</p>

        <nav className="mt-12 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4" aria-label="Footer">
          <Link href="/#top" className="text-sm text-white/75 transition hover:text-white">
            Home
          </Link>
          {navLinks.map((item) => (
            <Link
              key={item.hrefId}
              href={`/#${item.hrefId}`}
              className="text-sm text-white/75 transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-8 flex flex-wrap gap-3" aria-label="Social media">
          {[
            ["LinkedIn", socialLinks.linkedin],
            ["Facebook", socialLinks.facebook],
            ["Instagram", socialLinks.instagram],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/75 transition hover:border-white/35 hover:text-white"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {company.copyrightYear} {company.legalName}. All rights reserved.
          </p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms & Conditions
            </Link>
          </div>
        </div>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/60">
          {company.office}
          <br />
          <a href={WHATSAPP_URL} className="text-white hover:underline" target="_blank" rel="noopener noreferrer">
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
        </p>
      </div>
    </footer>
  );
}
