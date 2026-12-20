import type { Post } from "../types";

export const post: Post = {
  slug: "data-brokers-vs-public-profiles",
  title: "Data Brokers vs Public Profiles: Two Halves of Your Footprint",
  description: "The difference between accounts you created and records data brokers compile about you, and how to tackle each.",
  date: "2026-12-11",
  tags: ["privacy", "basics"],
  tldr: "Public profiles are accounts you made and can delete. Data broker records are compiled about you and need opt-out requests. Clean up both, starting with your own accounts.",
  body: [
    { p: "Your footprint has two halves. One you built yourself. The other was built about you." },
    { h: "Public profiles" },
    { p: "Accounts on social, gaming, forum and dating sites. You can find them with a username search and delete them directly. This is what Who Am I Online covers." },
    { h: "Data broker records" },
    { p: "People search sites buy and merge records like addresses, phone numbers and relatives. You did not sign up, but your data is there. Removing it means sending opt-out requests to each broker, often repeatedly." },
    { h: "Where to start" },
    { ol: ["Delete your old accounts first; they often feed broker records.", "Search your name on people search sites and file opt-outs.", "Use privacy laws where you live to demand deletion.", "Recheck every few months; brokers re-add data."] },
  ],
};
