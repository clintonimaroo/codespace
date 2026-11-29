// Created by Clinton Imaro on 29th November 2026.
import type { S } from "@/components/policy-page";

export const privacySections: S[] = [
  {
    id: "who",
    title: "Who we are",
    body: "Code Space is a nonprofit community for young builders across Africa, fiscally sponsored by The Hack Foundation (Hack Club), a US 501(c)(3) nonprofit, EIN 81-2908499. This policy applies to everyone who interacts with us: members, applicants, programme participants, event attendees, partners and visitors to codespaces.org.",
  },
  {
    id: "collect",
    title: "What we collect",
    body: "Most of what we hold comes straight from you, when you join, apply, register or get in touch:",
    cols: true,
    items: [
      "Your name and contact details",
      "Your school, work or professional background",
      "Your city and country",
      "Your interests, skills and goals",
      "Answers to applications for programmes and opportunities",
      "Social media handles you choose to share",
      "Feedback on our events and programmes",
      "Messages you send us",
    ],
    after: "When you visit our website, we also collect your IP address, device and browser type, the pages you visit, how long you stay and the site that sent you. We don't collect passwords or card details. Donations are handled by our fiscal sponsor's payment providers.",
  },
  {
    id: "use",
    title: "How we use it",
    cols: true,
    items: [
      "Give you access to our community, events and programmes",
      "Review applications and match you with opportunities",
      "Send updates, opportunities and our newsletter",
      "Reply to your messages and requests",
      "Measure our impact and share anonymised numbers with funders",
      "Share stories from the community, with your permission",
      "Keep our spaces safe under our code of conduct",
      "Improve our website and programmes",
    ],
  },
  {
    id: "young",
    title: "Young members",
    body: "Our community is for people aged 13 and above. If you're under 18, we ask for a parent or guardian's permission before you join a programme or event, and we handle your details with extra care. We never share a young member's personal information publicly without consent. We don't knowingly collect data from children under 13. If you think we have, email us and we will delete it.",
  },
  {
    id: "protect",
    title: "How we protect it",
    items: [
      "We store data with secure, encrypted services",
      "Only team members who need your data can see it",
      "We review who has access and remove it when people leave the team",
    ],
  },
  {
    id: "share",
    title: "Sharing your data",
    body: "We do not sell or rent your personal data. We only share it:",
    items: [
      "With partners or co-facilitators when it's needed to deliver a programme or opportunity, and we will tell you before we do",
      "With the tools we use to run Code Space, like our forms, email and analytics services, which handle it under their own privacy standards",
      "When the law requires it, or to protect someone's safety",
    ],
  },
  {
    id: "photos",
    title: "Photos at events",
    body: "We take photos and video at our events to share what the community is building. If you'd rather not be photographed, tell an organiser on the day. If you're in a photo you want taken down, email us and we will remove it.",
  },
  {
    id: "emails",
    title: "Your email preferences",
    body: "You can join or leave our mailing list and community channels at any time. Use the unsubscribe link at the bottom of any newsletter, or email us to update or remove your details.",
  },
  {
    id: "rights",
    title: "Your rights",
    body: "You have the right to:",
    cols: true,
    items: [
      "See the data we hold about you",
      "Correct anything that's wrong or out of date",
      "Ask us to delete your data",
      "Withdraw your consent at any time",
      "Complain to a data protection authority, such as the Nigeria Data Protection Commission",
    ],
    after: "To use any of these rights, email us and we will get back to you.",
  },
  {
    id: "cookies",
    title: "Cookies",
    body: "Our website uses cookies to understand how people use it and to improve what we show. We use Google Analytics to measure traffic, and nothing for advertising. You can block or clear cookies in your browser settings.",
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: "We may update this policy from time to time. The latest version always lives on this page. If we make a significant change, we will let you know through our channels or by email.",
  },
  {
    id: "contact",
    title: "Contact us",
    body: "Questions or concerns about your data? Email us with the subject line \"Privacy concern\".",
    email: "hello@codespaces.org",
  },
];
