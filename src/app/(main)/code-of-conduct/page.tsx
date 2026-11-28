// Created by Clinton Imaro on 28th November 2026.
import type { Metadata } from "next";
import Container from "@/components/container";

export const metadata: Metadata = {
  title: "Code of Conduct | Code Space",
  description: "How we expect everyone to show up in Code Space spaces, online and in person.",
};

const p = "font-graphik text-[14px] sm:text-[17px] text-gray-600 leading-relaxed";
const h2 = "text-lg sm:text-xl font-semibold mb-3 sm:mb-4";
const list = "list-disc pl-6 mt-2 space-y-2 font-graphik text-[14px] sm:text-[17px] text-gray-600";

const sections: { title: string; body?: string; items?: string[]; after?: string }[] = [
  {
    title: "Why we have this",
    body: "Code Space is a community of young builders learning, shipping and growing together. That only works when everyone feels safe to ask questions, share unfinished work and take up space. This code applies to everyone in the community: members, organisers, volunteers, speakers, mentors, judges, sponsors and partners.",
  },
  {
    title: "Where it applies",
    body: "Everywhere Code Space shows up, including:",
    items: [
      "Our Telegram, WhatsApp, Discord and other community chats",
      "Hackathons, conferences, meetups and virtual events, including Spacer's Hack",
      "Our social media pages, comments and direct messages linked to Code Space activity",
      "Any space where you are representing Code Space",
    ],
  },
  {
    title: "What we expect",
    items: [
      "Be kind and patient, especially with people who are just starting out",
      "Respect people's time, boundaries and different backgrounds",
      "Give feedback on the work, not the person",
      "Credit other people's work and ideas, and never pass them off as your own",
      "Follow the rules of the venue and the event you are attending",
      "Look out for each other and speak up if something feels off",
    ],
  },
  {
    title: "What is not okay",
    items: [
      "Harassment, bullying, threats or intimidation of any kind",
      "Discrimination or jokes based on gender, religion, ethnicity, tribe, disability, age, appearance or background",
      "Unwanted sexual attention, comments or contact",
      "Sharing someone's private information or images without their permission",
      "Spam, scams, unsolicited promotion or recruiting members into schemes",
      "Plagiarism or cheating at hackathons, including submitting work built before the event when the rules say otherwise",
      "Disrupting talks, sessions or community chats on purpose",
    ],
  },
  {
    title: "Reporting",
    body: "If you experience or witness anything that breaks this code, tell an organiser at the event or email us at hello@codespaces.org. You can report anonymously. We will treat every report seriously and keep the details private, sharing them only with the people who need to act on it.",
  },
  {
    title: "What happens next",
    body: "Organisers will review what happened and decide on a fair response. Depending on what happened, that can include:",
    items: [
      "A private conversation or warning",
      "Removal from a chat, session or event",
      "Disqualification from a hackathon or loss of prizes",
      "A temporary or permanent ban from Code Space spaces",
    ],
    after: "Where someone is in danger, we will contact the venue, the relevant authorities or emergency services.",
  },
  {
    title: "Changes",
    body: "We may update this code as the community grows. The latest version will always live on this page.",
  },
];

export default function CodeOfConduct() {
  return (
    <div className="min-h-screen bg-white">
      <Container>
        <div className="mx-auto max-w-3xl py-6 sm:py-10 md:py-20">
          <h1 className="font-graphik mb-3 text-[24px] font-bold tracking-tight sm:text-[32px] md:text-[51px]">Code of Conduct</h1>
          <p className={`${p} mb-8 sm:mb-12`}>Last updated 28 November 2026</p>
          <div className="space-y-8 sm:space-y-12">
            {sections.map((s, i) => (
              <section key={s.title}>
                <h2 className={h2}>{i + 1}. {s.title}</h2>
                {s.body && <p className={p}>{s.body}</p>}
                {s.items && <ul className={list}>{s.items.map((t) => <li key={t}>{t}</li>)}</ul>}
                {s.after && <p className={`${p} mt-4`}>{s.after}</p>}
              </section>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
