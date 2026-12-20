import type { Post } from "../types";

export const post: Post = {
  slug: "osint-self-audit",
  title: "Run an OSINT Self-Audit Before Someone Else Does",
  description: "Use open source intelligence techniques on yourself to see what an investigator, recruiter or attacker could learn in ten minutes.",
  date: "2026-12-06",
  tags: ["osint", "security"],
  tldr: "OSINT is gathering what is publicly available. Run it on yourself with a username search, an image check and a name search, then remove what you would not want a stranger to piece together.",
  body: [
    { p: "Open source intelligence sounds like spy work, but it is mostly searching public pages carefully. Anyone can do it, which is exactly why you should do it to yourself first." },
    { h: "A ten-minute audit" },
    { ol: ["Search every username you use on Who Am I Online.", "Expand the profile pictures panel and see which photos are reused across sites.", "Search your full name in quotes on a search engine.", "Reverse image search your most used avatar.", "Note every location, employer and birthday you find."] },
    { h: "Think like an attacker" },
    { p: "Ask what someone could do with what you found: answer your security questions, guess your passwords, impersonate you to a friend, or find your home. Each answer points to something to remove or make private." },
    { h: "Fix the biggest risks first" },
    { ul: ["Remove exact birthdays and home areas from public profiles", "Swap reused avatars on sensitive sites", "Delete accounts you no longer use", "Turn on two-factor authentication everywhere you keep an account"] },
  ],
};
