import type { Post } from "../types";

export const post: Post = {
  slug: "username-reuse-risks",
  title: "Why Reusing the Same Username Everywhere Is a Privacy Risk",
  description: "How one reused handle links your accounts together, what that exposes, and simple ways to separate the parts of your life online.",
  date: "2026-12-04",
  tags: ["privacy", "username"],
  tldr: "A reused username lets anyone connect your accounts across sites in seconds, joining your real name to hobbies, locations and past posts. Use separate handles for separate parts of your life.",
  body: [
    { p: "A consistent handle feels like a personal brand. It also works like a key that opens a map of your whole online life." },
    { h: "What one handle reveals" },
    { ul: ["Your real name from a professional profile", "Your city from a fitness or gaming profile", "Your face from an avatar reused across sites", "Your past interests from a forum account you made years ago"] },
    { p: "None of these alone says much. Joined together by the same username, they draw a detailed picture that anyone can assemble." },
    { h: "Who uses this" },
    { p: "Recruiters and journalists, but also scammers building a believable pretext, stalkers, and people running account takeover attacks who try leaked passwords on every account with your handle." },
    { h: "How to separate" },
    { ol: ["Keep one handle for professional, public use.", "Use different handles for gaming, dating and hobbies.", "Use email aliases so a single address does not tie everything together.", "Search each handle to see what is already linked, and clean up old overlaps."] },
  ],
};
