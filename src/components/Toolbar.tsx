"use client";

import { useEffect, useRef, useState } from "react";
import { CATEGORY_LABEL } from "@/lib/format";
import Icon, { type IconName } from "./Icon";

export type Sort = "found" | "rich" | "name" | "joined" | "followers";
export type View = "grid" | "list";

const SORTS: { id: Sort; label: string }[] = [
  { id: "rich", label: "Most detail" },
  { id: "found", label: "Order found" },
  { id: "followers", label: "Followers" },
  { id: "joined", label: "Oldest first" },
  { id: "name", label: "Platform A–Z" },
];

const EXPORTS: { id: "print" | "text" | "csv" | "json"; label: string; hint: string; icon: IconName }[] = [
  { id: "print", label: "Printable report", hint: "Print or save as PDF", icon: "file" },
  { id: "text", label: "Plain text", hint: "Readable .txt document", icon: "list" },
  { id: "csv", label: "CSV / Excel", hint: "Spreadsheet-ready rows", icon: "grid" },
  { id: "json", label: "JSON", hint: "Structured raw detail", icon: "copy" },
];

function useOutside<T extends HTMLElement>(open: boolean, close: () => void) {
  const ref = useRef<T>(null);
  useEffect(() => {
    if (!open) return;
    const on = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("mousedown", on);
    document.addEventListener("keydown", on);
    return () => {
      document.removeEventListener("mousedown", on);
      document.removeEventListener("keydown", on);
    };
  }, [open, close]);
  return ref;
}

function Menu({ label, icon, children, badge }: { label: string; icon: IconName; children: (close: () => void) => React.ReactNode; badge?: number }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const ref = useOutside<HTMLDivElement>(open, close);
  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="panel flex h-9 items-center gap-1.5 rounded-md px-2.5 text-xs text-ink-dim transition-colors hover:border-line-strong hover:text-accent"
      >
        <Icon name={icon} size={13} />
        {label}
        {!!badge && <span className="rounded bg-accent px-1 text-[10px] text-on-accent">{badge}</span>}
        <Icon name="chevron" size={12} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="panel absolute right-0 z-30 mt-1 min-w-52 rounded-lg bg-panel-solid p-1 shadow-2xl">{children(close)}</div>}
    </div>
  );
}

export default function Toolbar({
  filter,
  onFilter,
  shown,
  categories,
  activeCats,
  onCats,
  sort,
  onSort,
  view,
  onView,
  onExport,
  disabled,
}: {
  filter: string;
  onFilter: (v: string) => void;
  shown: number;
  categories: Record<string, number>;
  activeCats: string[];
  onCats: (v: string[]) => void;
  sort: Sort;
  onSort: (s: Sort) => void;
  view: View;
  onView: (v: View) => void;
  onExport: (k: "print" | "text" | "csv" | "json") => void;
  disabled: boolean;
}) {
  const cats = Object.entries(categories).sort((a, b) => b[1] - a[1]);
  return (
    <div className="no-print mb-3 flex flex-wrap items-center gap-2">
      <label className="panel flex h-9 min-w-0 flex-1 items-center gap-2 rounded-md px-2.5 sm:max-w-64 sm:flex-none">
        <Icon name="search" size={13} className="text-ink-mute" />
        <input
          value={filter}
          onChange={(e) => onFilter(e.target.value)}
          placeholder="Filter results…"
          aria-label="Filter results"
          className="w-full bg-transparent text-[16px] text-ink outline-none placeholder:text-ink-mute"
        />
        {filter && (
          <button onClick={() => onFilter("")} aria-label="Clear filter" className="text-ink-mute hover:text-accent">
            <Icon name="x" size={12} />
          </button>
        )}
      </label>

      <Menu label="Filters" icon="filter" badge={activeCats.length}>
        {() => (
          <div className="max-h-80 overflow-auto p-1">
            {cats.length === 0 && <p className="p-2 text-xs text-ink-mute">No results yet</p>}
            {cats.map(([c, n]) => {
              const on = activeCats.includes(c);
              return (
                <button
                  key={c}
                  onClick={() => onCats(on ? activeCats.filter((x) => x !== c) : [...activeCats, c])}
                  className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-xs text-ink hover:bg-accent/10"
                >
                  <span className={`grid h-3.5 w-3.5 place-items-center rounded-sm border ${on ? "border-accent bg-accent text-on-accent" : "border-line-strong"}`}>
                    {on && <Icon name="check" size={10} />}
                  </span>
                  {CATEGORY_LABEL[c] ?? c}
                  <span className="ml-auto text-ink-mute">{n}</span>
                </button>
              );
            })}
            {activeCats.length > 0 && (
              <button onClick={() => onCats([])} className="mt-1 w-full rounded px-2 py-1.5 text-left text-xs text-accent hover:bg-accent/10">
                Clear filters
              </button>
            )}
          </div>
        )}
      </Menu>

      <span className="text-xs text-ink-mute">{shown} found</span>

      <div className="ml-auto flex items-center gap-2">
        <Menu label={SORTS.find((s) => s.id === sort)!.label} icon="sort">
          {(close) =>
            SORTS.map((s) => (
              <button
                key={s.id}
                onClick={() => {
                  onSort(s.id);
                  close();
                }}
                className={`flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-xs hover:bg-accent/10 ${s.id === sort ? "text-accent" : "text-ink"}`}
              >
                {s.label}
                {s.id === sort && <Icon name="check" size={12} className="ml-auto" />}
              </button>
            ))
          }
        </Menu>

        <div className="panel flex h-9 rounded-md p-0.5" role="radiogroup" aria-label="Layout">
          {(["grid", "list"] as const).map((v) => (
            <button
              key={v}
              role="radio"
              aria-checked={view === v}
              aria-label={v === "grid" ? "Grid view" : "List view"}
              onClick={() => onView(v)}
              className={`grid w-8 place-items-center rounded ${view === v ? "bg-accent text-on-accent" : "text-ink-mute hover:text-accent"}`}
            >
              <Icon name={v} size={13} />
            </button>
          ))}
        </div>

        <Menu label="Export" icon="download">
          {(close) =>
            EXPORTS.map((x) => (
              <button
                key={x.id}
                disabled={disabled}
                onClick={() => {
                  onExport(x.id);
                  close();
                }}
                className="flex w-full items-start gap-2.5 rounded px-2 py-2 text-left hover:bg-accent/10 disabled:opacity-40"
              >
                <Icon name={x.icon} size={14} className="mt-0.5 text-accent" />
                <span>
                  <span className="block text-xs text-ink">{x.label}</span>
                  <span className="block text-[11px] text-ink-mute">{x.hint}</span>
                </span>
              </button>
            ))
          }
        </Menu>
      </div>
    </div>
  );
}
