"use client";

import { useMemo } from "react";
import type { SearchState } from "@/hooks/useSearch";
import { CATEGORY_LABEL } from "@/lib/format";
import { brandFor, glyphFor } from "@/lib/icons";
import type { Category } from "@/lib/types";
import { Glyph } from "./Icon";

/**
 * Big platforms that hide profiles from logged-out servers. When their check
 * comes back blocked we can't say yes or no, so we hand the visitor a direct
 * link: in their own browser, where they are usually logged in, the real
 * profile loads.
 */
const MAJOR: Record<string, (u: string) => string> = {
  Instagram: (u) => `https://www.instagram.com/${u}/`,
  Facebook: (u) => `https://www.facebook.com/${u}`,
  Threads: (u) => `https://www.threads.com/@${u}`,
  LinkedIn: (u) => `https://www.linkedin.com/in/${u}`,
  "X (Twitter)": (u) => `https://x.com/${u}`,
  TikTok: (u) => `https://www.tiktok.com/@${u}`,
  Reddit: (u) => `https://www.reddit.com/user/${u}`,
};
/** These two are blocked often enough to come and go between searches, so they keep a card in the results either way. */
const PINNED = ["Instagram", "Threads"];

export type Unconfirmed = { platform: string; username: string; url: string; category: Category };

/** Pinned platforms whose check was blocked in this search. */
export function unconfirmed(state: SearchState): Unconfirmed[] {
  if (state.mode !== "username") return [];
  const found = new Set(state.profiles.map((p) => p.platform));
  return state.misses
    .filter((m) => m.blocked && PINNED.includes(m.platform) && !found.has(m.platform))
    .map((m) => ({ platform: m.platform, username: state.query, category: m.category, url: MAJOR[m.platform](encodeURIComponent(state.query)) }));
}

/** Stands in for a profile we could not confirm. It never claims the account exists. */
export function UnconfirmedCard({ item, list }: { item: Unconfirmed; list?: boolean }) {
  const path = glyphFor(item.platform);
  const color = brandFor(item.platform) ?? "#000000";
  return (
    <article className={`panel card-in relative cursor-pointer overflow-hidden rounded-3xl p-4 transition-colors hover:border-line-strong ${list ? "mb-3" : ""}`}>
      <div className="flex items-start gap-3">
        <div style={{ background: color }} className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-white">
          {path && <Glyph path={path} size={21} />}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-accent">
            <span className="truncate">{item.platform}</span>
            <span className="ml-auto rounded-full border border-line px-2 py-0.5 text-[10px] text-ink-mute">{CATEGORY_LABEL[item.category] ?? item.category}</span>
          </div>
          <h3 className="mt-0.5 truncate text-[15px] font-semibold text-ink">
            <a href={item.url} target="_blank" rel="noreferrer noopener" className="after:absolute after:inset-0 after:content-['']">
              Open on {item.platform}
            </a>
          </h3>
          <p className="truncate text-xs text-ink-dim">@{item.username}</p>
        </div>
      </div>
      <p className="mt-3 text-[13px] leading-relaxed text-ink-dim">{item.platform} blocked this check, so the account isn&apos;t confirmed.</p>
    </article>
  );
}

export default function CheckYourself({ state }: { state: SearchState }) {
  const items = useMemo(() => {
    if (state.status === "running" || state.mode !== "username") return [];
    const found = new Set(state.profiles.map((p) => p.platform));
    const u = encodeURIComponent(state.query);
    return state.misses
      .filter((m) => MAJOR[m.platform] && !found.has(m.platform) && m.blocked && !(state.profiles.length && PINNED.includes(m.platform)))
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
