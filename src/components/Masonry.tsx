"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

function subscribe(cb: () => void) {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
}
const columnsNow = () => (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1);

/**
 * Places each item in the currently shortest column, using each card's measured
 * height (or its estimate until it has rendered), so the columns end level.
 */
export default function Masonry({ items, layoutKey = "" }: { items: { key: string; weight: number; node: ReactNode }[]; layoutKey?: string }) {
  const n = useSyncExternalStore(subscribe, columnsNow, () => 3);
  const heights = useRef(new Map<string, number>());
  const [, setTick] = useState(0);
  const observer = useRef<ResizeObserver | null>(null);

  useEffect(() => {
    let frame = 0;
    observer.current = new ResizeObserver((entries) => {
      let changed = false;
      for (const e of entries) {
        const key = (e.target as HTMLElement).dataset.key;
        const h = Math.round(e.contentRect.height);
        if (key && h && heights.current.get(key) !== h) {
          heights.current.set(key, h);
          changed = true;
        }
      }
      if (changed && !frame) frame = requestAnimationFrame(() => ((frame = 0), setTick((t) => t + 1)));
    });
    return () => {
      cancelAnimationFrame(frame);
      observer.current?.disconnect();
    };
  }, []);

  // Items keep their column once placed, so streaming hits never reshuffle cards.
  // A new layoutKey (sort, filter, or the search finishing) lays everything out afresh.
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
    cols[idx].nodes.push(
      <div
        key={it.key}
        data-key={it.key}
        ref={(el) => {
          if (!el || !observer.current) return;
          observer.current.observe(el);
          return () => observer.current?.unobserve(el);
        }}
      >
        {it.node}
      </div>,
    );
    cols[idx].h += (heights.current.get(it.key) ?? it.weight) + 12;
  }
  return (
    <div className="grid items-start gap-3" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
      {cols.map((c, i) => (
        <div key={i} className="flex min-w-0 flex-col gap-3">
          {c.nodes}
        </div>
      ))}
    </div>
  );
}
