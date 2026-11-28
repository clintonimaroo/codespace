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
    body: "Everyone who takes part in Code Space: members, ambassadors, organisers, staff, volunteers, speakers, mentors, judges, sponsors, exhibitors and partners.",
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
      "Use inclusive language and respect people's time, privacy and boundaries",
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
      "Exploiting or manipulating younger or less experienced members",
      "Deliberately disrupting talks, sessions or community chats",
      "Plagiarism or cheating at hackathons, including submitting work built before the event when the rules say otherwise",
      "Using the Code Space name or brand without permission",
    ],
  },
  {
    id: "online",
    title: "In our online spaces",
    items: [
      "No spam, scams or unsolicited DMs to members, including job, crypto or course promotions",
      "Keep chats on topic and use the right channel for the right conversation",
      "Do not record or screenshot private conversations without consent",
      "Do not share offensive, misleading or AI-generated content passed off as real",
    ],
  },
  {
    id: "events",
    title: "At our events",
    items: [
      "No weapons of any kind, including explosives and fireworks. Anyone found with one will be asked to leave immediately",
      "Wear your badge where one is given, and follow instructions from organisers and venue staff",
      "Dress in a way that is comfortable and respectful of the space and the people in it",
      "If you feel unsafe, find any organiser. We can help you reach venue security or local authorities, walk you to a safe spot, or help in any other way you need",
    ],
  },
  {
    id: "under-18",
    title: "Members under 18",
    items: [
      "Members under 18 may need consent from a parent or guardian to attend in-person events",
      "Communication with under-18 members stays respectful, educational and related to Code Space activities",
      "Adults, including mentors and volunteers, should not hold private or personal conversations with under-18 members outside of programme activities",
    ],
  },
  {
    id: "leaders",
    title: "Ambassadors, mentors and organisers",
    body: "If you hold a role in Code Space, people look to you. Lead with care and hold yourself to a higher standard.",
    items: [
      "Never use your role for personal gain, favouritism or to pressure anyone",
      "Stay fair and calm when helping to settle a disagreement",
      "Pass any report you receive to the Code Space team quickly and keep it private",
    ],
  },
  {
    id: "partners",
    title: "Sponsors and partners",
    body: "Sponsors, exhibitors and partners are held to this code like everyone else, including in talks, booths, swag and recruiting. Breaking it can lead to the end of a partnership.",
  },
  {
    id: "report",
    title: "Reporting",
    body: "If you experience or see anything that breaks this code, email us or speak to any organiser, ambassador or community admin. You can report anonymously. Every report is treated with care and urgency, and only shared with the people who need to act on it.",
  },
  {
    id: "next",
    title: "What happens next",
    body: "Organisers will look into what happened and decide on a fair response based on how serious it is. That can include:",
    cols: true,
    items: [
      "A private conversation or a written warning",
      "Removal from a chat, session or event, with no refund",
      "Disqualification from a hackathon or loss of prizes",
      "A temporary or permanent ban from Code Space spaces",
      "Ending a sponsorship or partnership",
      "Involving the authorities in serious cases",
    ],
    after: "Where someone is in danger, we will contact the venue, the relevant authorities or emergency services.",
  },
  {
    id: "changes",
    title: "Changes",
    body: "We may update this code as the community grows. The latest version always lives on this page. Parts of it are adapted from the MLH and OSCA codes of conduct, which build on the Python Software Foundation and Geek Feminism policies, under CC BY 4.0.",
  },
];
