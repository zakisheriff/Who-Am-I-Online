import type { Post } from "../types";

export const post: Post = {
  slug: "developer-footprint-audit",
  title: "Auditing Your Developer Footprint Across GitHub, npm, PyPI, and Docker Hub",
  description: "Package registries and coding platforms keep public author profiles, emails, and activity logs forever. Here is how to audit yours.",
  date: "2026-12-18",
  tags: ["dev", "osint"],
  tldr: "Developers leave traces across GitHub, GitLab, npm, PyPI, Docker Hub, Hugging Face, Codewars, and LeetCode. One username search checks all of them together so you can spot forgotten packages and exposed emails.",
  body: [
    { p: "Even if you lock down your Instagram or X account, developer platforms remain public by default. Published packages, container images, and competitive coding leaderboards are indexed by search engines." },
    { h: "Platforms to check" },
    { ul: ["Code hosts: GitHub, GitLab, Hugging Face", "Package registries: npm, PyPI, Docker Hub", "Coding & Q&A: Dev.to, Hacker News, LeetCode, Codeforces, Codewars"] },
    { h: "What to clean up" },
    { p: "Remove personal phone numbers or home-city details from READMEs, rotate any old API tokens, and close dormant accounts on coding challenge sites you no longer use." },
  ],
};
