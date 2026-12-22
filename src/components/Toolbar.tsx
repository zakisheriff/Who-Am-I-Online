"use client";

import { GlassInput, GlassMenu, GlassSegmented } from "@zakisheriff/liquid-glass";
import { keepTextSelectable } from "@/lib/text-press";
import { CATEGORY_LABEL } from "@/lib/format";
import Icon from "./Icon";

export type Sort = "found" | "rich" | "name" | "joined" | "followers";
export type View = "grid" | "list";

const SORTS: { id: Sort; label: string }[] = [
  { id: "rich", label: "Most detail" },
  { id: "found", label: "Order found" },
  { id: "followers", label: "Followers" },
  { id: "joined", label: "Oldest first" },
  { id: "name", label: "Platform A–Z" },
];

type ExportKind = "print" | "text" | "csv" | "json";
const EXPORTS: { id: ExportKind; label: string; icon: "file" | "list" | "grid" | "copy" }[] = [
  { id: "print", label: "Printable report", icon: "file" },
  { id: "text", label: "Plain text", icon: "list" },
  { id: "csv", label: "CSV / Excel", icon: "grid" },
  { id: "json", label: "JSON", icon: "copy" },
];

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
  onExport: (k: ExportKind) => void;
  disabled: boolean;
}) {
  const cats = Object.entries(categories).sort((a, b) => b[1] - a[1]);
  const catItems = [
    ...cats.map(([c, n]) => ({
      label: `${CATEGORY_LABEL[c] ?? c} · ${n}`,
      checked: activeCats.includes(c),
      onSelect: () => onCats(activeCats.includes(c) ? activeCats.filter((x) => x !== c) : [...activeCats, c]),
    })),
    ...(activeCats.length ? [{ label: "Clear filters", icon: <Icon name="x" size={13} />, onSelect: () => onCats([]) }] : []),
  ];

  return (
    <div className="no-print mb-4 flex flex-wrap items-center gap-2">
      <div className="w-full min-w-0 sm:w-auto sm:flex-1 sm:max-w-72" onPointerDownCapture={keepTextSelectable}>
        <GlassInput type="search" value={filter} onChange={(e) => onFilter(e.target.value)} onClear={() => onFilter("")} placeholder="Filter results" aria-label="Filter results" />
      </div>

      <div className="relative">
        <GlassMenu
          aria-label="Filter by category"
          icon={<Icon name="filter" size={16} />}
          align="start"
          width={240}
          items={catItems.length ? catItems : [{ label: "No results yet", disabled: true }]}
          check={<Icon name="check" size={13} />}
        />
        {activeCats.length > 0 && (
          <span className="pointer-events-none absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[10px] text-on-accent">
            {activeCats.length}
          </span>
        )}
      </div>

      <span className="text-xs text-ink-dim">
        <b className="text-ink">{shown}</b> found
        {activeCats.length > 0 && ` · ${activeCats.map((c) => CATEGORY_LABEL[c] ?? c).join(", ")}`}
      </span>

      <div className="ml-auto flex items-center gap-2">
        <span className="hidden text-xs text-ink-mute sm:inline">{SORTS.find((s) => s.id === sort)!.label}</span>
        <GlassMenu
          aria-label="Sort results"
          align="start"
          width={200}
          icon={<Icon name="sort" size={16} />}
          check={<Icon name="check" size={13} />}
          items={SORTS.map((s) => ({ label: s.label, checked: s.id === sort, onSelect: () => onSort(s.id) }))}
        />
        <GlassSegmented
          size="sm"
          aria-label="Layout"
          options={[
            { label: "Grid", icon: <Icon name="grid" size={13} /> },
            { label: "List", icon: <Icon name="list" size={13} /> },
          ]}
          value={view === "grid" ? 0 : 1}
          onChange={(i) => onView(i === 0 ? "grid" : "list")}
        />
        <GlassMenu
          aria-label="Export results"
          align="end"
          width={200}
          icon={<Icon name="download" size={16} />}
          items={EXPORTS.map((x) => ({ label: x.label, icon: <Icon name={x.icon} size={14} />, disabled, onSelect: () => onExport(x.id) }))}
        />
      </div>
    </div>
  );
}
