"use client";

import { useState } from "react";
import type { Summary } from "@/lib/summary";
import Icon, { type IconName } from "./Icon";

function Panel({ title, icon, count, children, action }: { title: string; icon: IconName; count: number; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <section className="panel card-in mb-3 break-inside-avoid rounded-xl p-3.5">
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
          className={`max-w-full truncate rounded-md border px-2 py-1 text-xs transition-colors ${
            active === v ? "border-accent bg-accent text-on-accent" : "border-line text-ink hover:border-line-strong hover:text-accent"
          }`}
        >
          {v}
        </button>
      ))}
    </div>
  );
}

export default function SummaryPanels({ s, filter, onFilter }: { s: Summary; filter: string; onFilter: (v: string) => void }) {
  const [expanded, setExpanded] = useState(false);
  const avatars = expanded ? s.avatars : s.avatars.slice(0, 16);

  return (
    <>
      {s.avatars.length > 0 && (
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
      {s.banners.length > 0 && (
        <Panel title="Banners" icon="image" count={s.banners.length}>
          <div className="grid grid-cols-2 gap-1.5">
            {s.banners.map((b) => (
              <a key={b.src} href={b.profile.url} target="_blank" rel="noreferrer noopener" title={b.profile.platform}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.src} alt={b.profile.platform} loading="lazy" referrerPolicy="no-referrer" className="h-12 w-full rounded-md border border-line object-cover" />
              </a>
            ))}
          </div>
        </Panel>
      )}
      {s.usernames.length > 0 && (
        <Panel title="Usernames" icon="at" count={s.usernames.length}>
          <Chips items={s.usernames} onPick={onFilter} active={filter} />
        </Panel>
      )}
      {s.names.length > 0 && (
        <Panel title="Names" icon="user" count={s.names.length}>
          <Chips items={s.names} onPick={onFilter} active={filter} />
        </Panel>
      )}
      {s.emails.length > 0 && (
        <Panel title="Emails" icon="mail" count={s.emails.length}>
          <Chips items={s.emails} onPick={onFilter} active={filter} />
        </Panel>
      )}
      {s.locations.length > 0 && (
        <Panel title="Locations" icon="pin" count={s.locations.length}>
          <Chips items={s.locations} onPick={onFilter} active={filter} />
        </Panel>
      )}
      {s.websites.length > 0 && (
        <Panel title="Websites" icon="link" count={s.websites.length}>
          <Chips items={s.websites} onPick={onFilter} active={filter} />
        </Panel>
      )}
    </>
  );
}
