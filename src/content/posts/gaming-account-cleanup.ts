import type { Post } from "../types";

export const post: Post = {
  slug: "gaming-account-cleanup",
  title: "Cleaning Up Old Gaming Accounts and Gamer Tags",
  description: "Gaming profiles often hold your real name, location and friends. How to find old ones across launchers and communities and remove them.",
  date: "2026-12-08",
  tags: ["gaming", "cleanup"],
  tldr: "Old gaming profiles on launchers, stats sites and community hubs can leak your name, age and location. Search your past gamer tags, then delete or privatize what you no longer use.",
  body: [
    { p: "Gamer tags tend to start early and stick for years. Many people made their first accounts as kids, with real names and birthdays filled in." },
    { h: "Where gaming accounts hide" },
    { ul: ["Game launchers and stores", "Stats and leaderboard sites that mirror your profile automatically", "Modding communities and asset stores", "Game-specific forums and fan wikis", "Chess, speedrun and rhythm game communities"] },
    { h: "What they expose" },
    { p: "Display names that match your real one, country flags, friend lists that reveal your social circle, linked streaming channels and play schedules that show when you are home." },
    { h: "Clean up" },
    { ol: ["Search every old tag on Who Am I Online and filter by Gaming.", "Set profiles to private where you still play.", "Unlink streaming and social accounts you do not want connected.", "Delete accounts for games you have left; the Remove account link helps."] },
  ],
};
