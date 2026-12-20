import type { Post } from "../types";

export const post: Post = {
  slug: "doxxing-prevention-checklist",
  title: "Self-Doxxing Prevention: A 15-Minute Public Profile Audit",
  description: "Run through the same checklist OSINT investigators use so you find exposed addresses, phone numbers, and old accounts before someone else does.",
  date: "2026-12-16",
  tags: ["osint", "security"],
  tldr: "To protect yourself from doxxing, audit yourself first. Search your common usernames, emails, and phone number, remove leaked bios and location tags, delete dormant accounts, and opt out of contact brokers.",
  body: [
    { p: "Most doxxing relies on open-source intelligence: piecing together public profiles you forgot existed." },
    { h: "15-minute audit checklist" },
    { ol: ["Search your main username and any old handles on Who Am I Online", "Search your primary email and phone number", "Export the list and open every unfamiliar or dormant profile", "Remove city/neighborhood names, phone numbers, and birthdates from bios", "Use the direct deletion links to close accounts you no longer need"] },
  ],
};
