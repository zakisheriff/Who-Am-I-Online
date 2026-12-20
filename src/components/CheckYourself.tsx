"use client";

import { useMemo } from "react";
import type { SearchState } from "@/hooks/useSearch";
import { brandFor, glyphFor } from "@/lib/icons";

/**
 * Big platforms that hide profiles from logged-out servers. When their check
 * comes back blocked we can't say yes or no, so we hand the visitor a direct
 * link: in their own browser, where they are usually logged in, the real
 * profile loads.
 */
const MAJOR: Record<string, (u: string) => string> = {
  Instagram: (u) => `https://www.instagram.com/${u}/`,
  Facebook: (u) => `https://www.facebook.com/${u}`,
  Threads: (u) => `https://www.threads.net/@${u}`,
  LinkedIn: (u) => `https://www.linkedin.com/in/${u}`,
  "X (Twitter)": (u) => `https://x.com/${u}`,
  TikTok: (u) => `https://www.tiktok.com/@${u}`,
  Reddit: (u) => `https://www.reddit.com/user/${u}`,
};
/** Instagram's logged-out answer is the same for real and fake handles, so a "not found" from it means nothing either. */
const ALWAYS = new Set(["Instagram"]);

export default function CheckYourself({ state }: { state: SearchState }) {
  const items = useMemo(() => {
    if (state.status === "running" || state.mode !== "username") return [];
    const found = new Set(state.profiles.map((p) => p.platform));
    const u = encodeURIComponent(state.query);
    return state.misses
      .filter((m) => MAJOR[m.platform] && !found.has(m.platform) && (m.blocked || ALWAYS.has(m.platform)))
      .map((m) => ({ platform: m.platform, url: m.url ?? MAJOR[m.platform](u) }));
  }, [state.status, state.mode, state.query, state.profiles, state.misses]);

  if (!items.length) return null;

  return (
    <div className="panel mx-auto mt-8 max-w-6xl rounded-3xl p-5 sm:p-6">
      <h2 className="font-display text-xl text-accent">Check these yourself</h2>
      <p className="mt-1 text-sm text-ink-dim">
        These sites hide profiles from automated checks. Open each one: if a profile loads, the account exists.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((m) => {
          const path = glyphFor(m.platform);
          const color = brandFor(m.platform);
          return (
            <a
              key={m.platform}
              href={m.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line-strong bg-panel px-4 py-2 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
            >
              {path && (
                <svg viewBox="0 0 24 24" width={15} height={15} aria-hidden="true" fill={color ?? "currentColor"}>
                  <path d={path} />
                </svg>
              )}
              Open on {m.platform}
            </a>
          );
        })}
      </div>
    </div>
  );
}
