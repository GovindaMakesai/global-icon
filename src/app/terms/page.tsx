import type { Metadata } from "next";
import { LegalShell } from "@/components/Legal";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms for using the Global Icon Private Limited website, including how development-stage initiatives and AP Live are described.",
};

export default function TermsPage() {
  return (
    <LegalShell title="Terms & Conditions">
      <p>
        This website is an introduction to Global Icon Private Limited and its technology brand,
        Muqaddas Technology. By using the site you agree to read its descriptions in the way they
        are written.
      </p>
      <h2>What the pages claim</h2>
      <p>
        AP Live is described as an active platform and links to its Google Play listing. Gyan Mind,
        Gyan Mind Model 0.7, Gyan Sultanat, multilingual AI, and Muqaddas AI are described as
        development-stage or future work. They are not offered on this website as finished public
        products.
      </p>
      <p>
        The 90% social-impact statement and the 10 billion valuation statement are founding
        intentions. They are not financial reports, completed donations, or proof that a valuation
        or ownership change has happened.
      </p>
      <h2>AP Live</h2>
      <p>
        Downloading or using AP Live is governed by Google Play and by the application’s own terms,
        not by this page. This website does not publish download counts, ratings, or revenue.
      </p>
      <h2>Use of the site</h2>
      <p>
        You may read and share links to these pages. You may not present illustrations on the AP
        Live section as official screenshots, and you may not copy the site in a way that suggests
        an endorsement that is not stated here.
      </p>
      <p>
        The site is provided as information. It does not create a client, investment, or
        partnership relationship.
      </p>
    </LegalShell>
  );
}
