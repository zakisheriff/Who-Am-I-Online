import type { Post } from "../types";

export const post: Post = {
  slug: "what-is-a-digital-footprint",
  title: "What Is a Digital Footprint, and How Do You See Yours?",
  description: "A plain explanation of active and passive digital footprints, why they matter, and how to see every public profile tied to your username for free.",
  date: "2026-12-01",
  tags: ["basics", "privacy"],
  tldr: "Your digital footprint is every trace you leave online, from profiles you made to data others collect about you. The fastest way to see the public part is to search your usernames and email across hundreds of sites at once.",
  body: [
    { p: "Every account you open, every comment you post and every photo you upload adds to a record that outlives the moment. That record is your digital footprint. Most people have no idea how big theirs is until they look." },
    { h: "Active and passive footprints" },
    { p: "An active footprint is what you put out on purpose: a profile on a forum, a public playlist, a bio on a portfolio site. A passive footprint is collected about you: log files, ad profiles and data broker records. You control the first far more than the second, so that is where cleaning up starts." },
    { h: "Why it matters" },
    { ul: [
      "Recruiters, landlords and dates search your name and handle before meeting you.",
      "Old accounts with reused passwords are an easy way into your newer ones.",
      "A username you used at 14 can link your real name to things you would rather keep apart.",
      "Abandoned profiles keep showing your photo, city and birthday long after you forgot them.",
    ] },
    { h: "How to see yours" },
    { ol: [
      "List every username you have used, including old gamer tags and email prefixes.",
      "Search each one on Who Am I Online. It checks 2,800+ sites in about a minute.",
      "Open the list of every platform checked and note anything you did not expect.",
      "Use the Remove account link on each card to delete what you no longer need.",
    ] },
    { p: "Repeat the search every few months. Footprints grow quietly, and a short regular check keeps them small." },
  ],
  faq: [
    { q: "Is my digital footprint permanent?", a: "Not entirely. Deleting accounts removes most public traces, though archives and caches can keep copies for a while." },
    { q: "Can I check my digital footprint for free?", a: "Yes. Who Am I Online is completely free with no account or paywall." },
  ],
};
