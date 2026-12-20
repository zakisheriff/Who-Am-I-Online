import type { Post } from "../types";

export const post: Post = {
  slug: "why-footprint-search-should-be-free",
  title: "Why Seeing Your Own Digital Footprint Should Be Free",
  description: "Paywalled footprint tools charge you to see public information about yourself. Here is why Who Am I Online is free, and how it stays that way.",
  date: "2026-12-07",
  tags: ["about", "privacy"],
  tldr: "The information is already public, and knowing it is a basic privacy need. Who Am I Online shows every result and every field free, with no account, no paywall and nothing stored.",
  body: [
    { p: "Many footprint tools let you search for free, then blur the results until you pay. You end up paying to see information that is already public, about yourself." },
    { h: "Privacy is not a premium feature" },
    { p: "People most at risk from an exposed footprint, such as survivors of abuse, teenagers and people changing careers, are often the least able to pay a subscription. A safety check should not depend on a credit card." },
    { h: "How it stays free" },
    { ul: ["No accounts and no database of searches to maintain", "Checks run on demand and nothing is stored", "The site list builds on open, community-maintained research", "The code is open source"] },
    { h: "What free means here" },
    { p: "Every profile, every field, every export format, and the full list of platforms checked. No blurred cards, no unlock button." },
  ],
};
