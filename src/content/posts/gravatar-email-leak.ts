import type { Post } from "../types";

export const post: Post = {
  slug: "gravatar-email-leak",
  title: "How Gravatar Links Your Email to Your Public Avatar",
  description: "Gravatar hashes your email with MD5 to serve your avatar across WordPress, GitHub, and forums - which also makes that email discoverable.",
  date: "2026-12-18",
  tags: ["email", "privacy"],
  tldr: "Gravatar publishes a public JSON profile at the MD5 hash of your email address. Searching your email checks that hash and reveals any display name, bio, or linked accounts you saved on Gravatar.",
  body: [
    { p: "If you ever created a WordPress.com or Gravatar account, your email address is hashed with MD5 and mapped to a public profile endpoint. Anyone who knows your email can compute that hash and fetch your Gravatar card." },
    { h: "What Gravatar exposes" },
    { ul: ["Your profile photo", "Display name and short bio", "Location and verified external links you attached"] },
    { h: "How to clean it up" },
    { p: "Log in to Gravatar or WordPress.com to remove bio details and linked URLs, or disable your Gravatar profile if you no longer use it." },
  ],
};
