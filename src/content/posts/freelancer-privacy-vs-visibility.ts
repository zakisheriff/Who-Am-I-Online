import type { Post } from "../types";

export const post: Post = {
  slug: "freelancer-privacy-vs-visibility",
  title: "Balancing Visibility and Privacy as a Freelancer or Creator",
  description: "You need clients to find your work, not your home address or personal phone number. Here is how to separate public work from private life.",
  date: "2026-12-16",
  tags: ["privacy", "work"],
  tldr: "Freelancers and creators need public portfolios, but putting a personal cell number or home city on public profiles invites spam and broker scraping. Use a dedicated business email or contact form instead.",
  body: [
    { p: "Being discoverable online helps you land clients, yet many freelancers accidentally publish their personal phone number and primary email across Linktree, Behance, Dribbble, and GitHub." },
    { h: "Safer defaults for creators" },
    { ul: ["Replace raw phone numbers in bios with a contact form or dedicated business email", "Keep your personal social handles separate from your studio or creator brand", "Opt out of contact-data brokers that scrape freelance portfolios"] },
  ],
};
