import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Loader, Navbar, ScrollProgress } from "@/components/Chrome";
import { organizationJsonLd } from "@/lib/site";
import { getSiteUrl } from "@/lib/site-url";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument",
  display: "swap",
});

const description =
  "Global Icon Private Limited (Muqaddas Technology) creates technology, intelligent education initiatives, and digital platforms, including AP Live on Google Play.";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: "Global Icon Private Limited | Building Intelligence. Empowering Humanity.",
    template: "%s | Global Icon",
  },
  description,
  applicationName: "Global Icon",
  keywords: [
    "Global Icon Private Limited",
    "Muqaddas Technology",
    "AP Live",
    "Gyan Mind",
    "educational technology",
  ],
  openGraph: {
    title: "Global Icon Private Limited",
    description,
    type: "website",
    locale: "en_US",
    siteName: "Global Icon Private Limited",
  },
  twitter: {
    card: "summary_large_image",
    title: "Global Icon Private Limited",
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#05070e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const json = JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c");
  return (
    <html lang="en" className={`${jakarta.variable} ${instrument.variable} h-full antialiased`}>
      <body className="min-h-full bg-void font-sans text-ink">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-[#101624]"
        >
          Skip to content
        </a>
        <Loader />
        <ScrollProgress />
        <Suspense fallback={<div className="fixed inset-x-0 top-0 z-50 h-20 border-b border-white/10 bg-[#05070e]/80" />}>
          <Navbar />
        </Suspense>
        <main id="content">{children}</main>
        <Footer />
        <WhatsAppButton />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
      </body>
    </html>
  );
}
