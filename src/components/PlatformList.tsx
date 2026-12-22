"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { GlassInput } from "@zakisheriff/liquid-glass";
import { keepTextSelectable } from "@/lib/text-press";
import type { PlatformInfo } from "@/lib/engine";
import { CATEGORY_LABEL } from "@/lib/format";

type Item = PlatformInfo & { hidden?: boolean };
const ADMIN = "waio-admin";

export default function PlatformList({ items: initial }: { items: Item[] }) {
  const [q, setQ] = useState("");
  const [items, setItems] = useState(initial);

  // Admin only: Option/Alt-click the Adult chip and enter the key to show the real names.
  const reveal = useCallback(
    async (key: string) => {
      const r = await fetch("/api/platforms/adult", { headers: { "x-admin-key": key } }).catch(() => null);
      if (!r?.ok) return false;
      const { items: adult } = (await r.json()) as { items: PlatformInfo[] };
      setItems([...initial.filter((p) => !p.hidden), ...adult].sort((a, b) => a.name.localeCompare(b.name)));
      return true;
    },
    [initial],
  );
  useEffect(() => {
    const saved = localStorage.getItem(ADMIN);
    // reveal() sets state only after its fetch resolves, not synchronously.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved) reveal(saved).then((ok) => ok || localStorage.removeItem(ADMIN));
  }, [reveal]);
  // On phones there is no Option key: pressing and holding the Adult chip for 2 seconds does the same.
  const hold = useRef<ReturnType<typeof setTimeout> | null>(null);
  const endHold = () => {
    if (hold.current) clearTimeout(hold.current);
    hold.current = null;
  };
  const unlock = async () => {
    const key = window.prompt("Admin key");
    if (key && (await reveal(key))) localStorage.setItem(ADMIN, key);
  };
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const p of items) c[p.category] = (c[p.category] ?? 0) + 1;
    return Object.entries(c).sort((a, b) => b[1] - a[1]);
  }, [items]);
  const tabs = ["all", ...counts.map(([c]) => c)];
  const [tab, setTab] = useState(0);
  const cat = tabs[tab];

  const shown = items.filter((p) => (cat === "all" || p.category === cat) && (!q || (!p.hidden && `${p.name} ${p.host}`.toLowerCase().includes(q.toLowerCase()))));

  return (
    <div className="mt-6">
      <div className="max-w-md" onPointerDownCapture={keepTextSelectable}>
        <GlassInput type="search" value={q} onChange={(e) => setQ(e.target.value)} onClear={() => setQ("")} placeholder="Find a platform" aria-label="Find a platform" />
      </div>
      <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Category">
        {tabs.map((c, i) => (
          <button
            key={c}
            role="tab"
            aria-selected={i === tab}
            onClick={(e) => {
              setTab(i);
              if (c === "adult" && e.altKey) unlock();
            }}
            {...(c === "adult" && {
              onPointerDown: (e: React.PointerEvent) => {
                if (e.pointerType === "mouse") return;
                endHold();
                hold.current = setTimeout(() => {
                  hold.current = null;
                  unlock();
                }, 2000);
              },
              onPointerUp: endHold,
              onPointerLeave: endHold,
              onPointerCancel: endHold,
              onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
              style: { WebkitTouchCallout: "none", userSelect: "none" } as React.CSSProperties,
            })}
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
            {p.hidden ? (
              <>
                <span className="sr-only">Hidden adult site</span>
                <span aria-hidden className="pointer-events-none truncate text-ink blur-[5px] select-none">
                  {p.name}
                </span>
                <span aria-hidden className="pointer-events-none ml-auto shrink-0 truncate text-[11px] text-ink-mute blur-[4px] select-none">
                  {p.host}
                </span>
              </>
            ) : (
              <>
                <span className="truncate text-ink">{p.name}</span>
                <span className="ml-auto shrink-0 truncate text-[11px] text-ink-mute">{p.host}</span>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
