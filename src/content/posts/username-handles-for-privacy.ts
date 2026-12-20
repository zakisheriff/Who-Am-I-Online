import type { Post } from "../types";

export const post: Post = {
  slug: "username-handles-for-privacy",
  title: "How to Pick Unlinkable Usernames for New Accounts",
  description: "A simple system for separating your work, personal, gaming, and throwaway handles so one search never reveals everything.",
  date: "2026-12-16",
  tags: ["privacy", "guide"],
  tldr: "Reusing one unique username across 2,800+ websites turns a single handle into a master key to your life. Use separate handles for work, hobbies, and anonymous forums, and generate random handles with your password manager.",
  body: [
    { p: "The easiest way to shrink your future digital footprint is to stop connecting new accounts to your existing handle." },
    { h: "A practical 3-tier handle system" },
    { ol: ["Professional handle: used only for GitHub, LinkedIn, and your portfolio", "Personal/hobby handle: kept private or separate from your legal name", "Random generated handles: created by your password manager for forums, shopping, and one-off signups"] },
  ],
};
