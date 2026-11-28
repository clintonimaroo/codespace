// Created by Clinton Imaro on 28th November 2026.
export type S = { id: string; title: string; body?: string; items?: string[]; cols?: boolean; after?: string };

export const sections: S[] = [
  {
    id: "commitment",
    title: "Our commitment",
    body: "Code Space is a community of young builders learning, shipping and growing together. We are committed to keeping every Code Space space safe, welcoming and respectful, online and in person. Whether you are chatting in the community, joining a programme, attending an event or working with us as a partner, this code sets out how we expect everyone to show up. It applies to:",
    cols: true,
    items: [
      "Community members and ambassadors",
      "Programme participants, mentors and facilitators",
      "Event attendees, speakers and guests",
      "Volunteers, organisers and the core team",
      "Sponsors and partners",
    ],
  },
  {
    id: "values",
    title: "Our values",
    items: [
      "Inclusion: everyone is welcome, whatever their background, location or skill level",
      "Growth: we help each other learn, build and lead",
      "Respect: we treat every person with dignity, patience and fairness",
      "Integrity: we are honest, transparent and own our mistakes",
      "Building together: we get further when we ship as a community",
    ],
  },
  {
    id: "expect",
    title: "Expected behaviour",
    body: "Everyone in Code Space is expected to:",
    cols: true,
    items: [
      "Be kind and patient, especially with people who are just starting out",
      "Use inclusive language that does not exclude or put anyone down",
      "Give feedback on the work, not the person",
      "Respect people's privacy, time and boundaries",
      "Credit other people's work and ideas",
      "Speak up, respectfully, when you see behaviour that goes against these values",
      "Represent Code Space in a way that reflects our mission",
    ],
  },
  {
    id: "not-okay",
    title: "Unacceptable behaviour",
    body: "We do not tolerate:",
    cols: true,
    items: [
      "Harassment of any kind, whether verbal, sexual, emotional or physical",
      "Discrimination based on gender, age, ethnicity, tribe, religion, disability, sexual orientation or nationality",
      "Threats, intimidation, stalking or bullying",
      "Unwelcome advances, sexual or otherwise",
      "Sharing someone's personal information or images without their consent",
      "Exploiting or manipulating younger or less experienced members",
      "Demeaning or disruptive behaviour in chats, sessions or events",
      "Misusing or misrepresenting the Code Space name and brand",
    ],
  },
  {
    id: "online",
    title: "Online conduct",
    body: "Our Slack and WhatsApp communities, Discord servers during hackathons, GitHub and social media pages are Code Space spaces too. In them:",
    items: [
      "No spam, scams or unsolicited DMs to members, including job, crypto or course promotions",
      "Keep chats inclusive, safe and on topic, and use the right channel for the right conversation",
      "Do not post offensive, inappropriate or misleading content",
      "Do not record or screenshot private conversations without consent",
    ],
  },
  {
    id: "under-18",
    title: "Members under 18",
    body: "Some of our members are under 18. When they take part in Code Space programmes or spaces:",
    items: [
      "A parent or guardian's consent is needed at registration for in-person programmes and events",
      "Communication with them stays respectful, educational and strictly professional",
      "Adults, including mentors, volunteers and the core team, do not hold private or personal conversations with them outside of programme activities",
    ],
  },
  {
    id: "dress",
    title: "Dress code at events",
    body: "We do not have a set dress code. We ask that you dress in a way that is respectful of the people and the setting, comfortable for learning and building, and mindful of the cultures in the room.",
  },
  {
    id: "leaders",
    title: "Ambassadors, mentors and leads",
    body: "If you hold a leadership, mentoring or ambassador role in Code Space, people look to you. That means you:",
    items: [
      "Act as a role model, with integrity, inclusion and care",
      "Report any concerns you see or hear to the Code Space team quickly and privately",
      "Never use your role for personal gain, favouritism or to pressure anyone",
      "Stay fair and objective when helping to settle a disagreement",
    ],
  },
  {
    id: "report",
    title: "Reporting a violation",
    body: "If you experience or see behaviour that breaks this code, email us confidentially or speak to an ambassador, community admin or anyone on the Code Space team. You can report anonymously. Every report is handled with care, discretion and urgency, and we will look into it and act.",
  },
  {
    id: "next",
    title: "Consequences",
    body: "Depending on how serious it is, breaking this code can lead to:",
    cols: true,
    items: [
      "A verbal or written warning",
      "Temporary suspension from events, programmes or the community",
      "Permanent removal from Code Space",
      "Ending a sponsorship, partnership or public affiliation",
      "Legal action in serious cases, such as harassment or abuse",
    ],
  },
  {
    id: "partners",
    title: "Sponsors and partners",
    body: "We expect sponsors and partners to share our values and hold high ethical standards in everything they do with our community, from talks and booths to recruiting. Misconduct can lead to a review of the partnership, public dissociation or ending it.",
  },
  {
    id: "changes",
    title: "Changes to this code",
    body: "We may update this code as the community grows. The latest version always lives on this page. Our hackathons, like Spacer's Hack, also have their own event code of conduct.",
  },
];
