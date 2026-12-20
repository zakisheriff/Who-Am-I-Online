import type { Post } from "../types";

export const post: Post = {
  slug: "find-every-account-with-your-username",
  title: "How to Find Every Account Registered With Your Username",
  description: "A step-by-step method to find every site where your username exists, including forums, gaming, dating and adult sites you may have forgotten.",
  date: "2026-12-02",
  tags: ["how-to", "username"],
  tldr: "Search the username on a tool that checks thousands of sites at once, then review the found, not found and could not verify lists. Repeat for every variant you have used.",
  body: [
    { p: "Most people reuse one or two handles for years. That makes them easy to track, and it also means a single search can surface accounts you forgot you had." },
    { h: "Step 1: list your variants" },
    { ul: ["Your main handle and any versions with numbers or underscores", "The part of your email before the @", "Old gamer tags and forum names", "Your first and last name joined together"] },
    { h: "Step 2: run a wide search" },
    { p: "Who Am I Online checks each username against more than 2,800 platforms in parallel: big social networks, developer sites, game launchers, dating apps, adult sites and thousands of community forums. Results stream in as they are confirmed." },
    { h: "Step 3: read all three lists" },
    { p: "Found means the site returned a real profile. Not found means it reported no such user. Could not verify means the site blocked automated checks or timed out, so open those links by hand. They are often the ones people miss." },
    { h: "Step 4: decide what stays" },
    { p: "Keep the accounts you use. For the rest, the Remove account link goes straight to the platform's deletion page where one exists." },
  ],
  faq: [
    { q: "Does a username match prove the account is mine?", a: "No. Someone else can own the same handle. Check the profile picture, name and dates before acting." },
    { q: "Why do some sites show as could not verify?", a: "Some sites block automated requests or time out. Visit those links directly to check." },
  ],
};
