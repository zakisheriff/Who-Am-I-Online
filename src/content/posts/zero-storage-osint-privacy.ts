import type { Post } from "../types";

export const post: Post = {
  slug: "zero-storage-osint-privacy",
  title: "Why Zero-Storage Footprint Search Matters for Your Privacy",
  description: "Many people-search sites log every query you type and build a profile on you. Learn why Who Am I Online stores nothing at all.",
  date: "2026-12-16",
  tags: ["about", "privacy"],
  tldr: "A privacy tool should never become another data broker. Who Am I Online has no database, no user accounts, and no search logs - your query streams directly to your browser and disappears when you close the tab.",
  body: [
    { p: "Ironically, many 'background check' and 'footprint scanner' websites monetize your curiosity by logging every username, email, and phone number you search." },
    { h: "How Who Am I Online is different" },
    { ul: ["No database and no search history table", "Every check runs live with no-store caching", "Exports (JSON, CSV, text, print) are created locally in your browser", "Open-source code you can inspect or self-host"] },
  ],
};
