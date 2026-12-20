"use client";

import { useSyncExternalStore, type ReactNode } from "react";

function subscribe(cb: () => void) {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
}
const columnsNow = () => (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1);

/** Places each item in the currently shortest column, so rows never open with gaps. */
export default function Masonry({ items }: { items: { key: string; weight: number; node: ReactNode }[] }) {
  const n = useSyncExternalStore(subscribe, columnsNow, () => 3);
  const cols: { h: number; nodes: ReactNode[] }[] = Array.from({ length: n }, () => ({ h: 0, nodes: [] }));
  for (const it of items) {
    let best = cols[0];
    for (const c of cols) if (c.h < best.h - 1) best = c;
    best.nodes.push(<div key={it.key}>{it.node}</div>);
    best.h += it.weight + 12;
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
