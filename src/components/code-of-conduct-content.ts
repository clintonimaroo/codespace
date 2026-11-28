// Created by Clinton Imaro on 28th November 2026.
export type S = { id: string; title: string; body?: string; items?: string[]; cols?: boolean; after?: string };

export const sections: S[] = [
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
      "Our Slack and WhatsApp communities",
      "Our Discord servers during hackathons",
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
