import type { Post } from "../types";

export const post: Post = {
  slug: "phone-number-footprint-check",
  title: "Searching a Phone Number: What Is Public and What Is Not",
  description: "What a free phone number search can actually verify on the open web, why most apps hide numbers behind logins, and how to check for leaks.",
  date: "2026-12-20",
  tags: ["phone", "privacy"],
  tldr: "Most social networks hide phone numbers behind login walls, so a free public search checks open messaging links like Telegram and scans public profile bios for exposed numbers. Always verify whether a number appears in your own bios or contact brokers.",
  body: [
    { p: "When you search a phone number on Who Am I Online, it behaves differently from a username or email search. Most websites never expose phone numbers on public profile URLs." },
    { h: "What a free phone search can see" },
    { ul: ["Public messaging endpoints such as Telegram t.me/+number links when phone discovery is enabled", "Phone numbers accidentally pasted into public bios, Linktree pages, or developer profiles", "Direct opt-out links for contact-data brokers that buy and sell phone records"] },
    { h: "Why most platforms do not show phone numbers" },
    { p: "Instagram, TikTok, LinkedIn, and dating apps keep phone numbers inside private account settings. Any free tool claiming it can pull your private number from every app without an account is guessing." },
    { h: "What to do next" },
    { ol: ["Run a username and email search too, because leaked numbers often sit inside old bios", "Lock down phone-number discovery in Telegram, WhatsApp, and Signal", "Use the broker opt-out list if you have public work profiles"] },
  ],
  faq: [
    { q: "Does Who Am I Online store the phone number I search?", a: "No. Searches run in memory and nothing is logged or saved." },
  ],
};
