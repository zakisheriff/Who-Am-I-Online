import type { Post } from "../types";

export const post: Post = {
  slug: "secure-accounts-you-keep",
  title: "Securing the Accounts You Decide to Keep",
  description: "After cleaning up, lock down the accounts that remain with unique passwords, two-factor authentication and tighter privacy settings.",
  date: "2026-12-12",
  tags: ["security", "how-to"],
  tldr: "Give every remaining account a unique password from a manager, turn on app or key based two-factor authentication, and trim what each profile shows publicly.",
  body: [
    { p: "Deleting is half the job. The accounts you keep deserve a quick hardening pass." },
    { h: "Passwords" },
    { ul: ["Use a password manager and a unique password for every site", "Check whether your email appears in known breaches and change those passwords first"] },
    { h: "Two-factor authentication" },
    { p: "Prefer an authenticator app or a hardware key over SMS. Save backup codes somewhere safe." },
    { h: "Profile settings" },
    { ul: ["Hide your email and phone from your public profile", "Remove birthdays and exact locations", "Limit who can see friends, followers and activity", "Review connected apps and revoke what you do not use"] },
    { h: "Keep it up" },
    { p: "Run a footprint search every few months and repeat this pass for anything new." },
  ],
};
