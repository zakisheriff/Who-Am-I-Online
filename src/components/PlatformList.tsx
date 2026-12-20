"use client";

import { useMemo, useState } from "react";
import { GlassInput } from "@zakisheriff/liquid-glass";
import type { PlatformInfo } from "@/lib/engine";
import { CATEGORY_LABEL } from "@/lib/format";

export default function PlatformList({ items }: { items: PlatformInfo[] }) {
  const [q, setQ] = useState("");
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const p of items) c[p.category] = (c[p.category] ?? 0) + 1;
    return Object.entries(c).sort((a, b) => b[1] - a[1]);
  }, [items]);
  const tabs = ["all", ...counts.map(([c]) => c)];
  const [tab, setTab] = useState(0);
  const cat = tabs[tab];

  const shown = items.filter((p) => (cat === "all" || p.category === cat) && (!q || `${p.name} ${p.host}`.toLowerCase().includes(q.toLowerCase())));

  return (
    <div className="mt-6">
      <div className="max-w-md">
        <GlassInput type="search" value={q} onChange={(e) => setQ(e.target.value)} onClear={() => setQ("")} placeholder="Find a platform" aria-label="Find a platform" />
      </div>
      <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Category">
        {tabs.map((c, i) => (
          <button
            key={c}
            role="tab"
            aria-selected={i === tab}
            onClick={() => setTab(i)}
            className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
              i === tab ? "border-accent bg-accent text-on-accent" : "border-line text-ink-dim hover:border-line-strong hover:text-accent"
            }`}
          >
            {c === "all" ? "All" : (CATEGORY_LABEL[c] ?? c)}{" "}
            <span className="opacity-70">{c === "all" ? items.length : counts.find(([k]) => k === c)?.[1]}</span>
          </button>
        ))}
      </div>
      <p className="mt-4 text-xs text-ink-mute">{shown.length.toLocaleString("en-US")} shown</p>
      <ul className="mt-2 grid grid-cols-1 gap-x-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((p, i) => (
          <li key={`${p.name}${i}`} className="flex items-baseline gap-2 border-b border-line py-2">
            <span className="truncate text-ink">{p.name}</span>
            <span className="ml-auto shrink-0 truncate text-[11px] text-ink-mute">{p.host}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
