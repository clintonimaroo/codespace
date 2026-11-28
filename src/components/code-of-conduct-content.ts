// Created by Clinton Imaro on 28th November 2026.
export type S = { id: string; title: string; body?: string; items?: string[]; cols?: boolean; after?: string };

export const sections: S[] = [
  {
    id: "commitment",
    title: "Our commitment",
    body: "Code Space is a community of young builders learning, shipping and growing together. People join to ask questions, share unfinished work and meet others like them, and none of that happens unless they feel safe. This code is how we protect that, in our chats, programmes and events. It applies to:",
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
      "If something feels off, say so, or tell someone on the team",
      "Carry the Code Space name with care when you are out in the world",
    ],
  },
  {
    id: "not-okay",
    title: "Unacceptable behaviour",
    body: "We do not tolerate:",
    cols: true,
    items: [
      "Harassing anyone, in words, actions or messages",
      "Discrimination based on gender, age, ethnicity, tribe, religion, disability, sexual orientation or nationality",
      "Threats, intimidation, stalking or bullying",
      "Flirting, sexual comments or touching that the other person did not ask for",
      "Sharing someone's personal information or images without their consent",
      "Exploiting or manipulating younger or less experienced members",
      "Putting people down or derailing chats, sessions or events on purpose",
      "Speaking for Code Space or using our name and logo without permission",
    ],
  },
  {
    id: "online",
    title: "Online conduct",
    body: "Our Slack and WhatsApp communities, Discord servers during hackathons, GitHub and social media pages are Code Space spaces too. In them:",
    items: [
      "No spam, scams or unsolicited DMs to members, including job, crypto or course promotions",
      "Stay on topic and post in the channel that fits",
      "Think before you post. Nothing hateful, explicit or fake",
      "What is said in a DM or a private channel stays there unless everyone agrees to share it",
    ],
  },
  {
    id: "under-18",
    title: "Members under 18",
    body: "Some of our members are under 18. When they take part in Code Space programmes or spaces:",
    items: [
      "We ask for a parent or guardian's okay before they join in-person programmes and events",
      "Conversations with them stay about learning, building and Code Space activities",
      "Adults, including mentors, volunteers and the core team, keep chats with them in group or public channels, not private DMs"
    ],
  },
  {
    id: "dress",
    title: "Dress code at events",
    body: "Wear what you are comfortable building in. Just keep it respectful of the people around you and the venue you are in.",
  },
  {
    id: "leaders",
    title: "Ambassadors, mentors and leads",
    body: "If you hold a leadership, mentoring or ambassador role in Code Space, people look to you. That means you:",
    items: [
      "Set the tone. Others will copy how you treat people",
      "Pass on anything worrying you see or hear to the Code Space team quickly and privately",
      "Never use your role to pick favourites, get something for yourself or pressure anyone",
      "Hear both sides before stepping into a disagreement",
    ],
  },
  {
    id: "report",
    title: "Reporting a violation",
    body: "Seen or experienced something that breaks this code? Email us or message an ambassador, community admin or anyone on the team. You do not have to give your name. We read every report, keep it between the people who need to know, and follow up.",
  },
  {
    id: "next",
    title: "Consequences",
    body: "What we do depends on what happened. It can be:",
    cols: true,
    items: [
      "A quiet word or a formal warning",
      "A break from events, programmes or the community",
      "Being removed from Code Space for good",
      "Ending a sponsorship or partnership",
      "Going to the police in serious cases",
    ],
  },
  {
    id: "partners",
    title: "Sponsors and partners",
    body: "Sponsors and partners get the same rules as everyone else, in their talks, booths, swag and hiring. If a partner breaks them, we will talk to them first, and we will walk away from the partnership if we need to.",
  },
  {
    id: "changes",
    title: "Changes to this code",
    body: "We may update this code as the community grows. The latest version always lives on this page. Our hackathons, like Spacer's Hack, also have their own event code of conduct.",
  },
];
