import type { Metadata } from "next";
import { LegalShell } from "@/components/Legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How the Global Icon Private Limited website handles information. The contact form does not send or store messages yet.",
};

export default function PrivacyPage() {
  return (
    <LegalShell title="Privacy Policy">
      <p>
        This policy describes the public website of Global Icon Private Limited. It does not
        describe the AP Live application, which has its own store listing and in-app policies.
      </p>
      <h2>Information this website collects</h2>
      <p>
        The contact form checks your name, email, subject, and message in the browser. Those
        details are not sent to a server and are not stored by this website, because no email
        service is connected. Closing or refreshing the page clears them.
      </p>
      <p>
        This website does not run advertising or analytics scripts. It does not ask you to create
        an account. Your browser may still keep ordinary technical logs at the host that serves
        the site. Those logs are controlled by the hosting provider, not by a tracker added here.
      </p>
      <h2>Media</h2>
      <p>
        The homepage background video and its poster are stored with the website. The Google Play
        badge links to the official AP Live listing and is loaded from this site, not from a third
        party at view time.
      </p>
      <h2>Contact</h2>
      <p>
        A public company email address is not published on this site yet. When one is verified, it
        will be added to the contact section and this policy will say how messages are handled.
      </p>
    </LegalShell>
  );
}
