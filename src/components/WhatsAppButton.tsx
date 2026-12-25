import { WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/site";

export function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label={`Chat on WhatsApp ${WHATSAPP_DISPLAY}`}
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
        <path
          fill="currentColor"
          d="M16.01 3C9.4 3 4.03 8.37 4.03 14.98c0 2.1.55 4.15 1.6 5.96L4 29l8.22-1.59a11.9 11.9 0 0 0 3.79.61h.01c6.61 0 11.98-5.37 11.98-11.98C27.99 8.37 22.62 3 16.01 3Zm6.95 16.95c-.29.82-1.7 1.57-2.36 1.67-.6.09-1.36.13-2.2-.14-.5-.16-1.15-.38-1.98-.74-3.48-1.5-5.75-5.01-5.92-5.24-.17-.23-1.4-1.86-1.4-3.55s.88-2.52 1.2-2.86c.29-.32.77-.47 1.23-.47.15 0 .28 0 .4.01.36.02.54.04.78.6.29.69.99 2.4 1.08 2.58.09.17.15.38.03.61-.12.23-.18.38-.35.58-.18.2-.37.45-.53.6-.18.17-.36.36-.16.7.21.35.93 1.53 2 2.48 1.37 1.22 2.53 1.6 2.89 1.78.35.17.56.15.77-.09.21-.23.88-1.02 1.12-1.37.23-.35.47-.29.78-.17.32.12 2.01.95 2.36 1.12.35.17.58.26.66.4.09.15.09.84-.2 1.66Z"
        />
      </svg>
      <span className="wa-label">
        WhatsApp
        <strong>{WHATSAPP_DISPLAY}</strong>
      </span>
    </a>
  );
}
