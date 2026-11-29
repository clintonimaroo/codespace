// Clinton Imaro was here on 29th November 2026.
import { pageMeta } from "@/lib/site";
import type { Metadata } from "next";
import PolicyPage from "@/components/policy-page";
import { sections } from "@/components/code-of-conduct-content";

export const metadata: Metadata = pageMeta("/code-of-conduct", "Code of Conduct", "How we keep every Code Space space safe, welcoming and respectful, online and in person.");

const withExtras = sections.map((s) =>
  s.id === "report" ? { ...s, email: "hello@codespaces.org", emailNote: "Email us, anonymously if you like" } : s.id === "values" ? { ...s, lead: true } : s,
);

export default function CodeOfConduct() {
  return (
    <PolicyPage
      label="Code of conduct"
      title="Keeping Code Space safe, welcoming and respectful for everyone."
      intro="This applies to every Code Space chat, event and space, online and in person."
      updated="28 November 2026"
      cta={{ label: "Report something", href: "mailto:hello@codespaces.org" }}
      sections={withExtras}
    />
  );
}
