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
            { label: "LinkedIn", href: socialLinks.linkedin, network: "linkedin" },
            { label: "Facebook", href: socialLinks.facebook, network: "facebook" },
            { label: "Instagram", href: socialLinks.instagram, network: "instagram" },
          ].map(({ label, href, network }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/75 transition hover:border-white/35 hover:bg-white/10 hover:text-white"
            >
              <SocialIcon network={network} />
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

function SocialIcon({ network }: { network: string }) {
  if (network === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M5.2 3.5A2.2 2.2 0 1 1 5.2 8a2.2 2.2 0 0 1 0-4.5ZM3.4 9.7h3.6V21H3.4V9.7Zm5.8 0h3.5v1.55h.05c.49-.92 1.68-1.89 3.46-1.89 3.7 0 4.38 2.44 4.38 5.61V21h-3.6v-5.36c0-1.28-.02-2.93-1.79-2.93-1.79 0-2.06 1.39-2.06 2.84V21H9.2V9.7Z" />
      </svg>
    );
  }
  if (network === "facebook") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M14.2 8.2V6.7c0-.72.48-.89.82-.89h2.08V2.4L14.24 2.4c-3.18 0-3.91 2.38-3.91 3.91v1.89H8.1v3.31h2.23V21h3.87v-9.49h2.61l.34-3.31H14.2Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
