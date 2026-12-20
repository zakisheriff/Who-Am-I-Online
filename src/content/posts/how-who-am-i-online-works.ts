import type { Post } from "../types";

export const post: Post = {
  slug: "how-who-am-i-online-works",
  title: "How Who Am I Online Checks 250+ Top Sites in Seconds",
  description: "A look under the hood: profile extractors, page rules, the open site catalog, and how results are verified without storing anything.",
  date: "2026-12-15",
  tags: ["about", "technical"],
  tldr: "Each search fans out to thousands of public profile URLs in parallel, checks each response against a site-specific rule, and streams confirmed matches to your browser. Nothing is logged or stored.",
  body: [
    { p: "A search on Who Am I Online is three layers of checks running at the same time." },
    { h: "1. Profile extractors" },
    { p: "For about twenty large platforms with public profile APIs, the search pulls rich details: name, avatar, bio, follower counts, join dates and more." },
    { h: "2. Page rules" },
    { p: "For dozens more, the search loads the public profile page and reads its title and preview tags to confirm the profile exists and fill in details." },
    { h: "3. The open catalog" },
    { p: "Thousands of further sites come from an open, community-maintained catalog of profile URL patterns and detection rules. Each rule says what a real profile looks like versus a missing one." },
    { h: "Avoiding false matches" },
    { ul: ["Every rule is tested against a known account and a random one that should not exist", "Rules that match random names are removed", "Bot walls and challenge pages count as not verified, never as found"] },
    { h: "What it does not do" },
    { p: "No logins, no private APIs, no password reset tricks, no storage. Results exist only in your browser tab." },
  ],
};
