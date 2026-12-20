"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { BROKERS } from "@/lib/brokers";
import type { Profile } from "@/lib/types";
import Icon from "./Icon";

type LeakedPhone = {
  number: string;
  sources: { platform: string; url: string }[];
};

// Matches international (+1 415-555-0123) or formatted phone numbers (415-555-0123 / (415) 555-0123)
// while avoiding dates like 2024-01-15.
const PHONE_MATCH_RE = /(?:tel:)?(\+\d{1,3}[\s.-]?\(?\d{1,4}\)?(?:[\s.-]?\d{2,5}){2,4}|\(\d{3}\)[\s.-]?\d{3}[\s.-]?\d{4})/g;

function extractLeakedPhones(profiles: Profile[]): LeakedPhone[] {
  const byDigits = new Map<string, LeakedPhone>();

  for (const p of profiles) {
    const texts = [
      p.bio,
      p.location,
      p.website,
      ...(p.fields ?? []).flatMap((f) => [f.value, f.href]),
    ].filter((v): v is string => Boolean(v));

    for (const text of texts) {
      for (const m of text.matchAll(PHONE_MATCH_RE)) {
        const raw = m[1].trim();
        const digits = raw.replace(/\D/g, "");
        if (digits.length < 7 || digits.length > 15) continue;
        const entry = byDigits.get(digits);
        if (entry) {
          if (!entry.sources.some((s) => s.url === p.url)) {
            entry.sources.push({ platform: p.platform, url: p.url });
          }
        } else {
          byDigits.set(digits, {
            number: raw,
            sources: [{ platform: p.platform, url: p.url }],
          });
        }
      }
    }
  }

  return [...byDigits.values()];
}

/**
 * Shown only when a phone number is actually leaked in discovered public profiles,
 * letting the user confirm whether it is theirs and opt out of contact brokers.
 */
export default function BrokerExposure({ profiles }: { profiles: Profile[] }) {
  const leaked = useMemo(() => extractLeakedPhones(profiles), [profiles]);
  const [confirm, setConfirm] = useState<Record<string, "mine" | "not-mine">>({});

  if (!leaked.length) return null;

  return (
    <section className="panel mt-6 rounded-3xl p-5" aria-label="Phone number exposure">
      <h2 className="flex items-center gap-2 font-display text-xl tracking-[var(--display-tracking)] text-accent">
        <Icon name="shield" size={18} />
        Phone number found in public profiles
      </h2>

      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-dim">
        We found the following phone {leaked.length === 1 ? "number" : "numbers"} exposed in your public profile data. Confirm if{" "}
        {leaked.length === 1 ? "it belongs" : "they belong"} to you:
      </p>

      <ul className="mt-3 space-y-2">
        {leaked.map((item) => {
          const state = confirm[item.number];
          return (
            <li key={item.number} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line px-3.5 py-2.5 text-sm">
              <div className="min-w-0">
                <span className="font-mono font-semibold text-ink">{item.number}</span>
                <span className="ml-2 text-xs text-ink-mute">
                  found on{" "}
                  {item.sources.map((s, idx) => (
                    <span key={s.url}>
                      {idx > 0 && ", "}
                      <a href={s.url} target="_blank" rel="noreferrer noopener" className="underline decoration-dotted hover:text-accent">
                        {s.platform}
                      </a>
                    </span>
                  ))}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-ink-dim">Is this yours?</span>
                <button
                  type="button"
                  onClick={() => setConfirm((c) => ({ ...c, [item.number]: "mine" }))}
                  className={`rounded-full border px-3 py-1 transition-colors ${
                    state === "mine" ? "border-danger text-danger" : "border-line text-ink-dim hover:border-line-strong hover:text-ink"
                  }`}
                >
                  Yes, mine
                </button>
                <button
                  type="button"
                  onClick={() => setConfirm((c) => ({ ...c, [item.number]: "not-mine" }))}
                  className={`rounded-full border px-3 py-1 transition-colors ${
                    state === "not-mine" ? "border-accent text-accent" : "border-line text-ink-dim hover:border-line-strong hover:text-ink"
                  }`}
                >
                  Not mine
                </button>
              </div>
              {state === "mine" && (
                <p className="w-full text-xs text-danger">
                  Confirmed exposed. Remove it from the profile above and submit opt-out requests to the data brokers below.
                </p>
              )}
              {state === "not-mine" && (
                <p className="w-full text-xs text-ink-mute">
                  Marked as not your number.
                </p>
              )}
            </li>
          );
        })}
      </ul>

      <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {BROKERS.map((b) => (
          <li key={b.name}>
            <a
              href={b.url}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center justify-between gap-2 rounded-2xl border border-line px-3.5 py-2 text-sm text-ink transition-colors hover:border-line-strong hover:text-accent"
            >
              <span>{b.name}</span>
              <span className="text-[11px] text-ink-mute">{b.form ? "Removal form" : "Privacy request"}</span>
            </a>
          </li>
        ))}
      </ul>
      <Link href="/blog/remove-phone-number-from-data-brokers" className="mt-3 inline-block text-xs text-ink-mute hover:text-accent">
        How to remove your number from these services
      </Link>
    </section>
  );
}
