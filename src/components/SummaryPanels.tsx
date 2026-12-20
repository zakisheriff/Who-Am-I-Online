"use client";

import { useState } from "react";
import type { Summary } from "@/lib/summary";
import Icon, { type IconName } from "./Icon";

function Panel({ title, icon, count, children, action }: { title: string; icon: IconName; count: number; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <section className="panel card-in tilt rounded-3xl p-4">
      <header className="mb-2.5 flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-ink-dim">
        <Icon name={icon} size={12} className="text-accent" />
        {title} <span className="text-ink-mute">({count})</span>
        <span className="ml-auto">{action}</span>
      </header>
      {children}
    </section>
  );
}

function Chips({ items, onPick, active }: { items: string[]; onPick: (v: string) => void; active: string }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((v) => (
        <button
          key={v}
          onClick={() => onPick(active === v ? "" : v)}
          className={`max-w-full truncate rounded-full border px-3 py-1 text-xs transition-colors ${
            active === v ? "border-accent bg-accent text-on-accent" : "border-line text-ink hover:border-line-strong hover:text-accent"
          }`}
        >
          {v}
        </button>
      ))}
    </div>
  );
}

const chipWeight = (items: string[]) => 52 + Math.ceil(items.reduce((a, v) => a + v.length + 4, 0) / 34) * 30;

export function summaryItems(s: Summary, filter: string, onFilter: (v: string) => void) {
  const out: { key: string; weight: number; node: React.ReactNode }[] = [];
  if (s.avatars.length) out.push({ key: "s-avatars", weight: 60 + Math.ceil(Math.min(s.avatars.length, 16) / 8) * 46, node: <Avatars s={s} /> });
  if (s.banners.length) out.push({ key: "s-banners", weight: 60 + Math.ceil(s.banners.length / 2) * 54, node: <Banners s={s} /> });
  const chips: [string, string, IconName, string[]][] = [
    ["s-usernames", "Usernames", "at", s.usernames],
    ["s-names", "Names", "user", s.names],
    ["s-emails", "Emails", "mail", s.emails],
    ["s-locations", "Locations", "pin", s.locations],
    ["s-websites", "Websites", "link", s.websites],
  ];
  for (const [key, title, icon, items] of chips) {
    if (!items.length) continue;
    out.push({
      key,
      weight: chipWeight(items),
      node: (
        <Panel title={title} icon={icon} count={items.length}>
          <Chips items={items} onPick={onFilter} active={filter} />
        </Panel>
      ),
    });
  }
  return out;
}

function Banners({ s }: { s: Summary }) {
  return (
    <Panel title="Banners" icon="image" count={s.banners.length}>
      <div className="grid grid-cols-2 gap-1.5">
        {s.banners.map((b) => (
          <a key={b.src} href={b.profile.url} target="_blank" rel="noreferrer noopener" title={b.profile.platform}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={b.src} alt={b.profile.platform} loading="lazy" referrerPolicy="no-referrer" className="h-12 w-full rounded-2xl border border-line object-cover" />
          </a>
        ))}
      </div>
    </Panel>
  );
}

function Avatars({ s }: { s: Summary }) {
  const [expanded, setExpanded] = useState(false);
  const avatars = expanded ? s.avatars : s.avatars.slice(0, 16);

  return (
    <>
      {(
        <Panel
          title="Profile pictures"
          icon="user"
          count={s.avatars.length}
          action={
            s.avatars.length > 16 && (
              <button onClick={() => setExpanded((v) => !v)} className="normal-case tracking-normal text-accent hover:underline">
                {expanded ? "Collapse" : "Expand"}
              </button>
            )
          }
        >
          <div className="flex flex-wrap gap-1.5">
            {avatars.map((a) => (
              <a key={a.src} href={a.profile.url} target="_blank" rel="noreferrer noopener" title={a.profile.platform}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={a.src}
                  alt={a.profile.platform}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={(e) => ((e.currentTarget.parentElement as HTMLElement).style.display = "none")}
                  className="h-10 w-10 rounded-full border border-line-strong object-cover transition hover:scale-110 hover:border-accent"
                />
              </a>
            ))}
          </div>
        </Panel>
      )}
    </>
  );
}
