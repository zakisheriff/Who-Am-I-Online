import type { Post } from "../types";

export const post: Post = {
  slug: "chess-and-hobby-site-footprints",
  title: "Why Chess, Duolingo, and Hobby Sites Reveal More Than You Think",
  description: "Even harmless hobby sites like Chess.com, Lichess, and Duolingo publish your country, join date, active streak, and real name.",
  date: "2026-12-16",
  tags: ["osint", "privacy"],
  tldr: "Hobby platforms have public APIs that expose when you joined, when you were last online, your country, and sometimes your full name. If you reuse your main username there, anyone can correlate your timezone and schedule.",
  body: [
    { p: "When people think of digital footprints, they think of Instagram or LinkedIn. Yet hobby sites often have the most open APIs on the web." },
    { h: "What hobby APIs expose" },
    { ul: ["Chess.com and Lichess: join date, last online timestamp, country flag, and rating history", "Duolingo: display name, avatar, streak, and languages studied", "Letterboxd and Goodreads: taste, reviews, and watchlist timestamps"] },
    { p: "Simple protection" },
    { p: "Use a separate handle for hobby apps and avoid putting your real full name or city in your profile settings." },
  ],
};
