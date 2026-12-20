"use client";

import { useMemo, useState } from "react";
import type { Miss, SearchState } from "@/hooks/useSearch";
import { CATEGORY_LABEL } from "@/lib/format";

type Row = { platform: string; category: string; url?: string; state: "found" | "none" | "blocked" };

const TABS = ["All", "Found", "Not found", "Couldn't verify"] as const;

export default function Coverage({ state }: { state: SearchState }) {
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  const rows = useMemo<Row[]>(() => {
    const found: Row[] = state.profiles.map((p) => ({ platform: p.platform, category: p.category, url: p.url, state: "found" }));
    const rest: Row[] = state.misses.map((m: Miss) => ({ platform: m.platform, category: m.category, url: m.url, state: m.blocked ? "blocked" : "none" }));
    return [...found, ...rest];
  }, [state.profiles, state.misses]);

  const counts = { found: state.profiles.length, none: rows.filter((r) => r.state === "none").length, blocked: rows.filter((r) => r.state === "blocked").length };
  const want = [null, "found", "none", "blocked"][tab];
  const list = rows
    .filter((r) => !want || r.state === want)
    .filter((r) => !q || r.platform.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (a.state === "found" ? -1 : 0) - (b.state === "found" ? -1 : 0) || a.platform.localeCompare(b.platform));

  if (state.status === "idle" || rows.length === 0) return null;

  return (
    <section className="panel mt-6 rounded-3xl p-4" aria-label="Every platform checked">
      <button onClick={() => setOpen((v) => !v)} aria-expanded={open} className="flex w-full flex-wrap items-center gap-x-4 gap-y-1 text-left text-sm">
        <span className="font-display text-xl tracking-[var(--display-tracking)] text-accent">Every platform checked</span>
        <span className="text-ink-dim">
          <b className="text-ink">{rows.length.toLocaleString("en-US")}</b> checked · <b className="text-accent">{counts.found}</b> found ·{" "}
          {counts.none.toLocaleString("en-US")} not found · {counts.blocked.toLocaleString("en-US")} couldn&apos;t verify
        </span>
        <span className="ml-auto text-xs text-ink-mute">{open ? "Hide" : "Show list"}</span>
      </button>

      {open && (
        <div className="mt-4">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <div className="flex w-full flex-wrap gap-2" role="tablist" aria-label="Show">
              {TABS.map((t, i) => (
                <button
                  key={t}
                  role="tab"
                  aria-selected={i === tab}
                  onClick={() => setTab(i)}
                  className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                    i === tab ? "border-accent bg-accent text-on-accent" : "border-line text-ink-dim hover:border-line-strong hover:text-accent"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Find a platform"
              aria-label="Find a platform"
              className="h-8 min-w-0 flex-1 rounded-full border border-line bg-transparent px-3.5 text-[16px] text-ink outline-none placeholder:text-ink-mute focus:border-line-strong sm:max-w-60"
            />
            <span className="text-xs text-ink-mute">{list.length.toLocaleString("en-US")} shown</span>
          </div>
          <ul className="grid max-h-[60vh] grid-cols-1 gap-x-4 overflow-auto pr-1 text-xs sm:grid-cols-2 lg:grid-cols-4">
            {list.map((r, i) => (
              <li key={`${r.platform}${i}`} className="flex items-center gap-2 border-b border-line py-1.5">
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${r.state === "found" ? "bg-accent" : r.state === "blocked" ? "bg-ink-mute" : "bg-line-strong"}`}
                  title={r.state === "found" ? "Found" : r.state === "blocked" ? "Site blocked automated checks" : "Not found"}
                />
                {r.url ? (
                  <a href={r.url} target="_blank" rel="noreferrer noopener" className={`truncate hover:text-accent ${r.state === "found" ? "text-ink" : "text-ink-dim"}`}>
                    {r.platform}
                  </a>
                ) : (
                  <span className="truncate text-ink-dim">{r.platform}</span>
                )}
                <span className="ml-auto shrink-0 text-[10px] text-ink-mute">{CATEGORY_LABEL[r.category] ?? r.category}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[11px] text-ink-mute">
            Couldn&apos;t verify means the site blocked automated checks or timed out. Open the link to check by hand.
          </p>
        </div>
      )}
    </section>
  );
}
