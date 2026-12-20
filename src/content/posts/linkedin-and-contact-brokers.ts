import type { Post } from "../types";

export const post: Post = {
  slug: "linkedin-and-contact-brokers",
  title: "How Public LinkedIn Profiles Feed Contact-Data Brokers",
  description: "B2B sales tools scrape public work profiles and match them to personal phone numbers and emails. Here is how the pipeline works.",
  date: "2026-12-17",
  tags: ["brokers", "privacy"],
  tldr: "Contact-enrichment brokers start with public work profiles like LinkedIn, GitHub, and Kaggle, then cross-reference leaked or purchased phone records. Removing yourself requires opting out at the broker level, not just editing LinkedIn.",
  body: [
    { p: "Even if you never put your phone number on LinkedIn, sales-intelligence databases often link your name, job title, and LinkedIn URL to a personal cell number." },
    { h: "How brokers build the link" },
    { ul: ["Public work profiles provide your full name, company, city, and profile URL", "Third-party data aggregators supply historical phone numbers and personal emails", "Waterfall enrichment APIs combine multiple providers until a phone number is matched"] },
    { h: "Taking action" },
    { p: "When Who Am I Online detects work profiles in your results, it lists direct removal and privacy-request pages for 13 major contact-data brokers so you can opt out." },
  ],
};
