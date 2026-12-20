import type { Post } from "../types";

export const post: Post = {
  slug: "ghost-name-false-positives",
  title: "How Ghost-Name Testing Stops Fake Username Matches",
  description: "Some websites return HTTP 200 for every username on earth. Learn how Who Am I Online tests a random ghost handle to filter out false positives.",
  date: "2026-12-17",
  tags: ["technical", "osint"],
  tldr: "Whenever a site matches your username, Who Am I Online can run the exact same check against a fresh random nonexistent handle. If the ghost handle also matches, the site is a wildcard and the fake hit is discarded.",
  body: [
    { p: "The biggest flaw in naive username checkers is trusting HTTP 200 status codes. Plenty of websites serve a generic 'Sign up' or 'Profile not found' page with a 200 OK status." },
    { h: "How the ghost-name check works" },
    { ol: ["Each search generates a random impossible handle like zqkxmtvb", "When a catalog or probe rule hits for your username, the engine checks the ghost handle on the same site", "If the ghost handle also returns a match, the site is flagged as unreliable and the false positive is dropped"] },
    { p: "Why a fresh name every search?" },
    { p: "Generating a new random handle per search ensures no website can cache or special-case a static test username." },
  ],
};
