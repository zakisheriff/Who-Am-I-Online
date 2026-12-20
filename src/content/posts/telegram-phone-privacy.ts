import type { Post } from "../types";

export const post: Post = {
  slug: "telegram-phone-privacy",
  title: "How to Hide Your Phone Number on Telegram",
  description: "By default or misconfiguration, anyone with your number can find your Telegram profile via t.me/+number. Lock it down in under a minute.",
  date: "2026-12-19",
  tags: ["phone", "privacy"],
  tldr: "If Telegram allows anyone to find you by phone number, a public t.me/+number link can resolve directly to your name, photo, and bio. Change both 'Who can see my phone number' and 'Who can find me by my number' to Nobody or My Contacts.",
  body: [
    { p: "Telegram lets people look up accounts using `t.me/+` followed by a phone number in international format. If your privacy settings are too open, strangers and automated scrapers can link your phone number to your Telegram identity." },
    { h: "Lock down Telegram in 4 steps" },
    { ol: ["Open Telegram Settings and go to Privacy and Security", "Tap Phone Number", "Set 'Who can see my phone number' to Nobody", "Set 'Who can find me by my number' to My Contacts"] },
    { h: "Test it afterward" },
    { p: "Run a Phone search on Who Am I Online after changing the setting. When locked down, your public profile should no longer resolve from your number." },
  ],
};
