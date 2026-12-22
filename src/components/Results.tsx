"use client";

import { useDeferredValue, useMemo, useState } from "react";
import type { SearchState } from "@/hooks/useSearch";
import { exportCSV, exportJSON, exportPrint, exportText } from "@/lib/export";
import { summarize, type Summary } from "@/lib/summary";
import type { Profile } from "@/lib/types";
import ProfileCard from "./ProfileCard";
import BrokerExposure from "./BrokerExposure";
import CheckYourself, { unconfirmed, UnconfirmedCard } from "./CheckYourself";
import Coverage from "./Coverage";
import Masonry from "./Masonry";
import { summaryItems } from "./SummaryPanels";
import Toolbar, { type Sort, type View } from "./Toolbar";

const cardWeight = (p: Profile) =>
  96 +
  (p.banner ? 80 : 0) +
  ([p.followers, p.following, p.posts, p.likes].some((n) => n !== undefined) ? 26 : 0) +
  (p.bio ? Math.min(3, Math.ceil(p.bio.length / 42)) * 21 + 12 : 0) +
  [p.location, p.email, p.website, p.joined, p.lastActive].filter(Boolean).length * 19 +
  (p.fields?.length ? 26 : 0) +
  44;

const richness = (p: Profile) =>
  [p.name, p.avatar, p.bio, p.location, p.email, p.website, p.joined, p.lastActive, p.banner, p.followers, p.posts].filter((v) => v !== undefined && v !== "").length +
  (p.fields?.length ?? 0) * 0.5;

function haystack(p: Profile) {
  return [p.platform, p.name, p.username, p.bio, p.location, p.email, p.website, p.url, p.category, ...(p.fields ?? []).map((f) => f.value)]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

export default function Results({ state, summary }: { state: SearchState; summary: Summary }) {
  const [filter, setFilter] = useState("");
  const [cats, setCats] = useState<string[]>([]);
  const [sort, setSort] = useState<Sort>("rich");
  const [view, setView] = useState<View>("grid");
  const q = useDeferredValue(filter.trim().toLowerCase());

  const categories = useMemo(() => {
    const c: Record<string, number> = {};
    state.profiles.forEach((p) => (c[p.category] = (c[p.category] ?? 0) + 1));
    return c;
  }, [state.profiles]);

  const shown = useMemo(() => {
    let list = state.profiles.map((p, i) => ({ p, i }));
    if (cats.length) list = list.filter(({ p }) => cats.includes(p.category));
    if (q) list = list.filter(({ p }) => haystack(p).includes(q));
    const by: Record<Sort, (a: { p: Profile; i: number }, b: { p: Profile; i: number }) => number> = {
      found: (a, b) => a.i - b.i,
      rich: (a, b) => richness(b.p) - richness(a.p) || a.i - b.i,
      name: (a, b) => a.p.platform.localeCompare(b.p.platform),
      joined: (a, b) => (a.p.joined ?? "9").localeCompare(b.p.joined ?? "9"),
      followers: (a, b) => (b.p.followers ?? -1) - (a.p.followers ?? -1),
    };
    return list.sort(by[sort]).map(({ p }) => p);
  }, [state.profiles, cats, q, sort]);

  const unsure = useMemo(
    () =>
      unconfirmed(state).filter(
        (m) => (!cats.length || cats.includes(m.category)) && (!q || `${m.platform} ${m.username} ${m.category}`.toLowerCase().includes(q)),
      ),
    [state, cats, q],
  );

  const visibleSummary = useMemo(() => (q || cats.length ? summarize(shown) : summary), [q, cats.length, shown, summary]);

  const onExport = (k: "print" | "text" | "csv" | "json") => {
    const data = shown.length ? shown : state.profiles;
    ({ print: exportPrint, text: exportText, csv: exportCSV, json: exportJSON })[k](state.query, data);
  };

  if (state.status === "idle") return null;

  return (
    <section className="mx-auto mt-8 w-full max-w-6xl px-5 pb-16" aria-label="Results">
      <Toolbar
        filter={filter}
        onFilter={setFilter}
        shown={shown.length}
        categories={categories}
        activeCats={cats}
        onCats={setCats}
        sort={sort}
        onSort={setSort}
        view={view}
        onView={setView}
        onExport={onExport}
        disabled={!state.profiles.length}
      />

      {state.profiles.length === 0 ? (
        <div className="panel mx-auto mt-10 max-w-md rounded-3xl p-8 text-center text-sm text-ink-dim">
          {state.status === "running" ? (
            <>
              <p className="caret font-display text-2xl text-accent">Tracing</p>
              <p className="mt-2 text-ink-mute">Profiles appear here the moment they are found.</p>
            </>
          ) : (
            <p>No public profiles found{state.status === "stopped" ? " before you stopped" : ""}.</p>
          )}
        </div>
      ) : view === "grid" ? (
        <Masonry
          layoutKey={`${sort}|${q}|${cats.join(",")}|${state.status === "running" ? "live" : "settled"}`}
          items={[
            ...summaryItems(visibleSummary, filter, setFilter),
            ...shown.map((p) => ({ key: p.url, weight: cardWeight(p), node: <ProfileCard p={p} /> })),
            ...unsure.map((m) => ({ key: m.url, weight: 130, node: <UnconfirmedCard item={m} /> })),
          ]}
        />
      ) : (
        <div className="mx-auto max-w-3xl">
          {shown.map((p) => (
            <ProfileCard key={p.url} p={p} list />
          ))}
          {unsure.map((m) => (
            <UnconfirmedCard key={m.url} item={m} list />
          ))}
        </div>
      )}
      <CheckYourself state={state} />
      <BrokerExposure profiles={state.profiles} />
      <Coverage state={state} />
    </section>
  );
}
