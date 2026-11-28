// Created by Clinton Imaro on 28th November 2026.
import type { Metadata } from "next";
import Container from "@/components/container";

export const metadata: Metadata = {
  title: "Code of Conduct",
  description: "How we expect everyone to show up in Code Space spaces, online and in person.",
};

type S = { id: string; title: string; body?: string; items?: string[]; cols?: boolean; after?: string };

const sections: S[] = [
  {
    id: "why",
    title: "Why we have this",
    body: "Code Space is a community of young builders learning, shipping and growing together. That only works when everyone feels safe to ask questions, share unfinished work and take up space. Harassment and abuse are never tolerated here.",
  },
  {
    id: "who",
    title: "Who it covers",
    body: "Everyone who takes part in Code Space: members, organisers, staff, volunteers, speakers, mentors, judges, sponsors, exhibitors and partners. Sponsors and exhibitors are held to the same standard as everyone else.",
  },
  {
    id: "where",
    title: "Where it applies",
    body: "Everywhere Code Space shows up, online and in person.",
    items: [
      "Event venues, including Spacer's Hack and every hackathon, conference and meetup we run",
      "Virtual events, livestreams and workshops",
      "Our Telegram, WhatsApp and Discord communities",
      "Our GitHub organisation and repositories",
      "Our official social media pages, comments and direct messages",
      "Anywhere you are representing Code Space",
    ],
  },
  {
    id: "expect",
    title: "What we expect",
    cols: true,
    items: [
      "Be kind and patient, especially with people who are just starting out",
      "Respect people's time, boundaries and different backgrounds",
      "Give feedback on the work, not the person",
      "Credit other people's work and ideas",
      "Follow the rules of the venue and the event you are attending",
      "Look out for each other and speak up if something feels off",
    ],
  },
  {
    id: "not-okay",
    title: "What is not okay",
    cols: true,
    items: [
      "Offensive comments about gender, gender identity, age, sexual orientation, disability, appearance, body size, race, ethnicity, tribe, religion or nationality",
      "Threats, intimidation, stalking or following someone",
      "Sharing someone's private information or images without consent, including doxxing",
      "Unwelcome sexual attention, comments or physical contact",
      "Sexualised images, activities or material, including in talks, demos, booths and uniforms",
      "Deliberately disrupting talks, sessions or community chats",
      "Spam, scams and unsolicited promotion",
      "Plagiarism or cheating at hackathons, including submitting work built before the event when the rules say otherwise",
    ],
  },
  {
    id: "events",
    title: "At our events",
    items: [
      "No weapons of any kind, including explosives and fireworks. Anyone found with one will be asked to leave immediately",
      "Wear your badge where one is given, and follow instructions from organisers and venue staff",
      "If you feel unsafe, find any organiser. We can help you reach venue security or local authorities, walk you to a safe spot, or help in any other way you need",
    ],
  },
  {
    id: "report",
    title: "Reporting",
    body: "If you experience or see anything that breaks this code, tell any organiser at the event or email us. You can report anonymously. Every report is taken seriously and only shared with the people who need to act on it.",
  },
  {
    id: "next",
    title: "What happens next",
    body: "Organisers will review what happened and decide on a fair response. That can include:",
    cols: true,
    items: [
      "A private conversation or warning",
      "Removal from a chat, session or event, with no refund",
      "Disqualification from a hackathon or loss of prizes",
      "A temporary or permanent ban from Code Space spaces",
    ],
    after: "Where someone is in danger, we will contact the venue, the relevant authorities or emergency services.",
  },
  {
    id: "changes",
    title: "Changes",
    body: "We may update this code as the community grows. The latest version always lives on this page. Parts of it are adapted from the MLH and OSCA codes of conduct, which build on the Python Software Foundation and Geek Feminism policies, under CC BY 4.0.",
  },
];

const body = "text-[15px] leading-[1.7] text-[#4B5266]";

export default function CodeOfConduct() {
  return (
    <div className="bg-white text-[#0C0C21]">
      <Container className="grid gap-10 pb-16 pt-16 md:grid-cols-12 md:pb-20 md:pt-24">
        <div className="md:col-span-7">
          <p className="text-[14px] font-semibold uppercase tracking-[0.04em] text-[#5B5AD1]">Code of conduct</p>
          <h1 className="mt-3 max-w-[560px] text-[32px] font-medium leading-[1.2] tracking-[-0.02em] md:text-[40px]">How we show up for each other, online and in person.</h1>
        </div>
        <div className="flex flex-col justify-end gap-5 md:col-span-5">
          <p className={body}>This applies to every Code Space chat, event and space. Read it once, then go build something with good people.</p>
          <div className="flex flex-wrap items-center gap-4 text-[14px]">
            <a href="mailto:hello@codespaces.org" className="rounded-full bg-[#5B5AD1] px-5 py-2.5 font-medium text-white transition-colors hover:bg-[#4B4AC0]">Report something</a>
            <span className="text-[#8A8FA3]">Last updated 28 November 2026</span>
          </div>
        </div>
      </Container>

      <Container className="grid gap-10 pb-24 md:grid-cols-12">
        <nav className="hidden md:col-span-3 md:block">
          <ul className="footer-col sticky top-28 space-y-2.5 text-[14px]">
            {sections.map((s, i) => (
              <li key={s.id} className="footer-link origin-left">
                <a href={`#${s.id}`} className="flex gap-3 text-[#4B5266] hover:text-[#0C0C21]">
                  <span className="w-5 tabular-nums text-[#A3A5B8]">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-9">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="grid scroll-mt-28 gap-4 border-t border-[#EEEEF3] py-10 first:border-t-0 first:pt-0 md:grid-cols-9 md:gap-10">
              <div className="md:col-span-3">
                <span className="text-[13px] tabular-nums text-[#A3A5B8]">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="mt-1 text-[20px] font-medium tracking-[-0.01em]">{s.title}</h2>
              </div>
              <div className="space-y-4 md:col-span-6">
                {s.body && <p className={body}>{s.body}</p>}
                {s.id === "report" && (
                  <div className="rounded-[14px] bg-[#ECEBFB] p-6">
                    <p className="text-[13px] text-[#5B5AD1]">Email us, anonymously if you like</p>
                    <a href="mailto:hello@codespaces.org" className="mt-1 inline-block text-[22px] font-medium tracking-[-0.01em] text-[#0C0C21] hover:text-[#5B5AD1]">hello@codespaces.org</a>
                    <p className="mt-2 text-[14px] text-[#4B5266]">At an event, any organiser can help right away.</p>
                  </div>
                )}
                {s.items && (
                  <ul className={`grid gap-x-8 gap-y-3 ${s.cols ? "sm:grid-cols-2" : ""}`}>
                    {s.items.map((t) => (
                      <li key={t} className={`flex gap-3 ${body}`}>
                        <span className="mt-[11px] size-1.5 shrink-0 rounded-full bg-[#5B5AD1]" />
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
                {s.after && <p className={body}>{s.after}</p>}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </div>
  );
}
