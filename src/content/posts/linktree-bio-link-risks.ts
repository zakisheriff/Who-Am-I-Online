import type { Post } from "../types";

export const post: Post = {
  slug: "linktree-bio-link-risks",
  title: "What Your Linktree and Bio-Link Pages Reveal About You",
  description: "Bio-link pages tie all your separate usernames together in one place, making cross-platform tracking effortless.",
  date: "2026-12-16",
  tags: ["social", "osint"],
  tldr: "Linktree and Beacons pages are a shortcut for OSINT researchers because they connect your main handle to your payment links, alternate accounts, and contact details in a single page.",
  body: [
    { p: "Even if you use different usernames on Instagram, YouTube, and GitHub, a single bio-link page often links them all together." },
    { h: "What to check on your bio-link page" },
    { ul: ["Old Venmo, Cash App, or PayPal.me links that expose your legal name", "WhatsApp or direct phone links you forgot were public", "Links to deleted or hijacked accounts that someone else could re-register"] },
  ],
};
