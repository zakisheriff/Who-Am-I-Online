import type { Post } from "../types";

export const post: Post = {
  slug: "discord-and-gaming-privacy",
  title: "Locking Down Steam, Roblox, and Gaming Profiles",
  description: "Gaming accounts often expose your real name, country, friends list, and play history to anyone who knows your handle.",
  date: "2026-12-16",
  tags: ["gaming", "privacy"],
  tldr: "Public Steam and Roblox profiles reveal your avatar, bio, country, friend network, and recent activity. Set Steam profile visibility to Friends Only and audit what your gaming handle links to.",
  body: [
    { p: "Many people reuse their teenage gaming handle across Steam, Roblox, Twitch, Discord, and Reddit. Searching that single handle quickly ties together years of activity." },
    { h: "Quick privacy fixes" },
    { ul: ["Steam: set Profile, Game Details, and Friends List to Friends Only", "Roblox: restrict who can message you, follow you, and see your inventory", "Remove links to your real-name social accounts from gaming bios"] },
  ],
};
