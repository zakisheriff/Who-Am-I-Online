"use client";

import { useRef, useSyncExternalStore, type ReactNode } from "react";

function subscribe(cb: () => void) {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
}
const columnsNow = () => (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1);

/** Places each item in the currently shortest column, so rows never open with gaps. */
export default function Masonry({ items, layoutKey = "" }: { items: { key: string; weight: number; node: ReactNode }[]; layoutKey?: string }) {
  const n = useSyncExternalStore(subscribe, columnsNow, () => 3);
  // Items keep their column once placed, so streaming hits never reshuffle (and re-animate) cards.
  const placed = useRef<{ sig: string; map: Map<string, number> }>({ sig: "", map: new Map() });
  const sig = `${n}|${layoutKey}`;
  if (placed.current.sig !== sig) placed.current = { sig, map: new Map() };
  const map = placed.current.map;

  const cols: { h: number; nodes: ReactNode[] }[] = Array.from({ length: n }, () => ({ h: 0, nodes: [] }));
  for (const it of items) {
    let idx = map.get(it.key);
    if (idx === undefined || idx >= n) {
      idx = 0;
      for (let i = 1; i < n; i++) if (cols[i].h < cols[idx].h - 1) idx = i;
      map.set(it.key, idx);
    }
    cols[idx].nodes.push(<div key={it.key}>{it.node}</div>);
    cols[idx].h += it.weight + 12;
  }
  return (
    <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
      {cols.map((c, i) => (
        <div key={i} className="flex min-w-0 flex-col gap-3">
          {c.nodes}
        </div>
      ))}
    </div>
  );
}
