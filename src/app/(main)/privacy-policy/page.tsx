// Clinton Imaro was here on 29th November 2026.
import { pageMeta } from "@/lib/site";
import type { Metadata } from "next";
import PolicyPage from "@/components/policy-page";
import { privacySections } from "@/components/privacy-content";

export const metadata: Metadata = pageMeta("/privacy-policy", "Privacy Policy", "What Code Space collects, why we collect it, who we share it with and the choices you have.");

export default function PrivacyPolicy() {
  return (
    <PolicyPage
      label="Privacy policy"
      title="How we look after your data at Code Space."
      intro="Your privacy matters to us. Here is what we collect, why, and the control you have over it."
      updated="29 November 2026"
      cta={{ label: "Ask about your data", href: "mailto:hello@codespaces.org?subject=Privacy%20concern" }}
      sections={privacySections}
    />
  );
}
