import type { Post } from "../types";

export const post: Post = {
  slug: "mastodon-and-fediverse-privacy",
  title: "How Mastodon and Bluesky Profiles Show Up in Public Searches",
  description: "Decentralized social networks expose public JSON profiles and federation endpoints by design. Understand what is visible.",
  date: "2026-12-16",
  tags: ["social", "privacy"],
  tldr: "Bluesky and Mastodon publish open API endpoints with your display name, bio, follower counts, and post totals. Everything on those profiles is public to any search engine or OSINT tool.",
  body: [
    { p: "Unlike walled-garden apps, Bluesky and Mastodon are built on open protocols. That makes them great for portability, but it also means your profile metadata is readable without logging in." },
    { h: "What is publicly readable" },
    { ul: ["Display name, handle, avatar, and banner image", "Bio text and any verified website links", "Follower, following, and post counts plus join date"] },
    { p: "Best practice" },
    { p: "Treat Bluesky and Mastodon bios like a public website. Never put personal contact details or private links in your profile header." },
  ],
};
