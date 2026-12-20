"use client";

import { memo, useState } from "react";
import { deleteUrl } from "@/lib/deletion";
import { CATEGORY_LABEL, compact, date, hostname } from "@/lib/format";
import type { Profile } from "@/lib/types";
import Icon, { Glyph } from "./Icon";

const hostOf = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
};
/** The site's own icon, for platforms the icon set doesn't cover. */
const favicon = (url: string) => `https://icons.duckduckgo.com/ip3/${hostOf(url)}.ico`;

/** Relative luminance of #rrggbb, 0 (black) to 1 (white). */
function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Small platform logo beside the platform name, in the brand's own colour. */
function PlatformMark({ p, size = 13 }: { p: Profile; size?: number }) {
  const [broken, setBroken] = useState(false);
  if (p.glyph) {
    // Black or white logos would vanish on one of the themes, so those follow the text colour.
    const l = p.brand ? luminance(p.brand) : 0;
    const plain = !p.brand || l < 0.02 || l > 0.9;
    return (
      <span className={plain ? "text-ink" : ""} style={plain ? undefined : { color: p.brand }}>
        <Glyph path={p.glyph} size={size} />
      </span>
    );
  }
  if (broken) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={favicon(p.url)} alt="" width={size} height={size} loading="lazy" referrerPolicy="no-referrer" onError={() => setBroken(true)} className="shrink-0 rounded-sm" />
  );
}

function Avatar({ p, size = 44 }: { p: Profile; size?: number }) {
  const [broken, setBroken] = useState(false);
  const [iconBroken, setIconBroken] = useState(false);
  const letter = (p.name ?? p.username ?? p.platform).trim().charAt(0).toUpperCase();
  if (!p.avatar || broken) {
    // No profile photo: show the platform's logo the way its app icon looks.
    if (p.glyph && p.brand) {
      return (
        <div
          style={{ width: size, height: size, background: p.brand, color: luminance(p.brand) > 0.6 ? "#111" : "#fff" }}
          className="grid shrink-0 place-items-center rounded-full"
        >
          <Glyph path={p.glyph} size={size * 0.48} />
        </div>
      );
    }
    if (!iconBroken) {
      return (
        <div style={{ width: size, height: size }} className="grid shrink-0 place-items-center rounded-full border border-line-strong bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={favicon(p.url)}
            alt=""
            width={size * 0.5}
            height={size * 0.5}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setIconBroken(true)}
            onLoad={(e) => e.currentTarget.naturalWidth <= 1 && setIconBroken(true)}
          />
        </div>
      );
    }
    return (
      <div
        style={{ width: size, height: size }}
        className="grid shrink-0 place-items-center rounded-full border border-line-strong bg-panel-solid font-display text-xl text-accent"
      >
        {letter}
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={p.avatar}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setBroken(true)}
      style={{ width: size, height: size }}
      className="shrink-0 rounded-full border border-line-strong bg-panel-solid object-cover"
    />
  );
}

const Stat = ({ n, label }: { n?: number; label: string }) =>
  n === undefined ? null : (
    <span>
      <b className="text-ink">{compact(n)}</b> <span className="text-ink-mute">{label}</span>
    </span>
  );

function ProfileCard({ p, list }: { p: Profile; list?: boolean }) {
  const [open, setOpen] = useState(false);
  const [bioOpen, setBioOpen] = useState(false);
  const [bannerBroken, setBannerBroken] = useState(false);
  const fields = p.fields ?? [];
  const facts = [
    p.location && { icon: "pin" as const, label: "Location", value: p.location },
    p.email && { icon: "mail" as const, label: "Email", value: p.email, href: `mailto:${p.email}` },
    p.website && { icon: "link" as const, label: "Website", value: hostname(p.website), href: p.website },
    p.joined && { icon: "calendar" as const, label: "Joined", value: date(p.joined) },
    p.lastActive && { icon: "clock" as const, label: "Last active", value: date(p.lastActive) },
  ].filter(Boolean) as { icon: "pin" | "mail" | "link" | "calendar" | "clock"; label: string; value: string; href?: string }[];
  const hasStats = [p.followers, p.following, p.posts, p.likes].some((n) => n !== undefined);

  return (
    <article className={`panel card-in tilt group relative cursor-pointer overflow-hidden rounded-3xl ${list ? "mb-3" : ""} transition-colors hover:border-line-strong ${list ? "flex flex-col sm:flex-row" : ""}`}>
      {p.banner && !bannerBroken && !list && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.banner} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setBannerBroken(true)} className="h-20 w-full object-cover opacity-90" />
      )}
      <div className="flex-1 p-4">
        <div className="flex items-start gap-3">
          <Avatar p={p} />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-accent">
              <PlatformMark p={p} size={13} />
              <span className="truncate">{p.platform}</span>
              {p.verified && <Icon name="check" size={12} className="text-accent" aria-label="Verified" />}
              <span className="ml-auto rounded-full border border-line px-2 py-0.5 text-[10px] text-ink-mute">{CATEGORY_LABEL[p.category] ?? p.category}</span>
            </div>
            <h3 className="mt-0.5 truncate text-[15px] font-semibold text-ink">
              <a href={p.url} target="_blank" rel="noreferrer noopener" aria-label={`Open ${p.platform} profile`} className="after:absolute after:inset-0 after:z-[1] after:content-['']">
                {p.name ?? p.username ?? hostname(p.url)}
              </a>
            </h3>
            {p.username && <p className="truncate text-xs text-ink-dim">@{p.username}</p>}
          </div>
        </div>

        {hasStats && (
          <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs">
            <Stat n={p.followers} label="Followers" />
            <Stat n={p.following} label="Following" />
            <Stat n={p.posts} label="Posts" />
            <Stat n={p.likes} label="Likes" />
          </div>
        )}

        {p.bio && (
          <p className={`mt-3 whitespace-pre-line text-[13px] leading-relaxed text-ink-dim ${bioOpen ? "" : "line-clamp-3"}`}>
            {p.bio}
          </p>
        )}
        {p.bio && p.bio.length > 160 && (
          <button onClick={() => setBioOpen((v) => !v)} className="relative z-[2] mt-1 text-xs text-ink-mute hover:text-accent">
            {bioOpen ? "Show less" : "Show more"}
          </button>
        )}

        {facts.length > 0 && (
          <dl className="mt-3 space-y-1 text-xs">
            {facts.map((f) => (
              <div key={f.label} className="flex items-center gap-2">
                <Icon name={f.icon} size={12} className="shrink-0 text-ink-mute" />
                <dt className="text-ink-mute">{f.label}:</dt>
                <dd className="min-w-0 truncate text-ink">
                  {f.href ? (
                    <a href={f.href} target="_blank" rel="noreferrer noopener" className="relative z-[2] hover:text-accent">
                      {f.value}
                    </a>
                  ) : (
                    f.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {fields.length > 0 && (
          <div className="mt-3">
            <button onClick={() => setOpen((v) => !v)} aria-expanded={open} className="relative z-[2] flex items-center gap-1 text-xs text-ink-mute hover:text-accent">
              {open ? "Hide fields" : `+${fields.length} more field${fields.length > 1 ? "s" : ""}`}
            </button>
            {open && (
              <dl className="relative z-[2] mt-2 space-y-1 border-l border-line pl-3 text-xs">
                {fields.map((f, i) => (
                  <div key={`${f.label}${i}`} className="flex gap-2">
                    <dt className="shrink-0 text-ink-mute">{f.label}:</dt>
                    <dd className="min-w-0 break-words text-ink">
                      {f.href ? (
                        <a href={f.href} target="_blank" rel="noreferrer noopener" className="relative z-[2] hover:text-accent">
                          {f.value}
                        </a>
                      ) : (
                        f.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        )}

        <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5 text-[11px]">
          <span className="truncate text-ink-mute">{hostname(p.url)}</span>
          <a
            href={deleteUrl(p.site, p.platform)}
            target="_blank"
            rel="noreferrer noopener"
            className="relative z-[2] flex shrink-0 items-center gap-1 text-ink-mute opacity-70 transition hover:text-danger hover:opacity-100"
          >
            <Icon name="trash" size={11} />
            Remove account
          </a>
        </div>
      </div>
    </article>
  );
}

export default memo(ProfileCard);
