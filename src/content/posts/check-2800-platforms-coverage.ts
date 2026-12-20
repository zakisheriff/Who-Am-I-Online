import type { Post } from "../types";

export const post: Post = {
  slug: "check-2800-platforms-coverage",
  title: "Understanding Found, Not Found, and Unverified Platforms",
  description: "At the bottom of every search, Who Am I Online shows how many sites matched, missed, or could not be verified. Here is what each number means.",
  date: "2026-12-18",
  tags: ["about", "technical"],
  tldr: "Every search reports exact counts for Found, Not Found, and Could Not Verify. Sites behind Cloudflare, rate limits, or login walls are marked Unverified rather than guessed, so you always know what was actually checked.",
  body: [
    { p: "Many username search tools hide errors and pretend every site was checked cleanly. Who Am I Online shows the full coverage breakdown at the bottom of your results." },
    { h: "The three buckets" },
    { ul: ["Found: the platform returned a verified profile match that also passed false-positive checks", "Not found: the site returned a clear missing-user response (like 404 or a 'user not found' marker)", "Couldn't verify: the site returned a bot challenge, timeout, rate limit, or failed the ghost-name control check"] },
    { h: "Inspecting the full list" },
    { p: "Click 'Show list' on the coverage bar to inspect which sites could not be verified and open their URLs manually if you want to double-check a specific account." },
  ],
};
