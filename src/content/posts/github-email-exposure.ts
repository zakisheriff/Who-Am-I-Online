import type { Post } from "../types";

export const post: Post = {
  slug: "github-email-exposure",
  title: "Why Your Email Shows Up on GitHub Commits (and How to Hide It)",
  description: "Every git commit you push embeds an email address in public history. Learn how GitHub search reveals it and how to switch to a noreply address.",
  date: "2026-12-19",
  tags: ["email", "dev"],
  tldr: "Git stores your configured email inside every commit object, and GitHub's user search can match public email addresses to your handle. Enable GitHub's private noreply email and update your local git config.",
  body: [
    { p: "Many developers are surprised to see their personal Gmail or work email show up in an email footprint search. Even if you hide your email on your GitHub profile page, old git commits still carry the email you committed with." },
    { h: "How to stop future leaks" },
    { ol: ["Open GitHub Settings -> Emails", "Check 'Keep my email addresses private'", "Copy your @users.noreply.github.com address", "Run git config --global user.email with that noreply address"] },
    { p: "What about old commits?" },
    { p: "Existing commits keep their metadata unless you rewrite repository history. For public open-source repos, changing your settings prevents new exposure going forward." },
  ],
};
