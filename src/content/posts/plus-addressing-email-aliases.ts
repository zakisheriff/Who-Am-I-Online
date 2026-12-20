import type { Post } from "../types";

export const post: Post = {
  slug: "plus-addressing-email-aliases",
  title: "Using Email Aliases and Plus-Addressing to Stop Cross-Site Tracking",
  description: "Stop giving every website the same email address. Learn when to use +tag aliases versus true masked email aliases.",
  date: "2026-12-16",
  tags: ["email", "security"],
  tldr: "Using one email everywhere lets data brokers and credential-stuffing bots link all your accounts. True random email aliases hide your real address, whereas +tag aliases are easy to strip back to your root email.",
  body: [
    { p: "When a single email leaks in a breach, attackers test that exact address across hundreds of websites." },
    { h: "Plus-addressing vs. true aliases" },
    { ul: ["Plus-addressing (name+site@gmail.com): great for inbox filtering, but anyone can strip the +site part to find your real address", "True masked aliases (iCloud Hide My Email, SimpleLogin, Proton Pass): generates a unique random address per service so breaches cannot be linked"] },
  ],
};
