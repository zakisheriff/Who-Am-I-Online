"use client";

import Link from "next/link";
import { BROKERS, WORK_HINT } from "@/lib/brokers";
import type { Profile } from "@/lib/types";
import Icon from "./Icon";

/**
 * Explains that work profiles feed contact-data brokers who sell phone numbers,
 * and links to each broker's removal page. Shown only when such a profile was found.
 */
export default function BrokerExposure({ profiles }: { profiles: Profile[] }) {
  const linked = profiles.filter((p) => p.category === "professional" || WORK_HINT.test(p.url) || p.fields?.some((f) => WORK_HINT.test(f.href ?? "")));
  if (!linked.length) return null;
  const names = [...new Set(linked.map((p) => p.platform))].slice(0, 4).join(", ");

  return (
    <section className="panel mt-6 rounded-xl p-5" aria-label="Phone number exposure">
      <h2 className="flex items-center gap-2 font-display text-xl tracking-[var(--display-tracking)] text-accent">
        <Icon name="shield" size={18} />
        Your phone number may be for sale
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-dim">
        Contact-data services match work profiles like <b className="text-ink">{names}</b> to personal phone numbers and emails, then sell them to anyone with
        an account. Ask each one to remove you.
      </p>
      <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {BROKERS.map((b) => (
          <li key={b.name}>
            <a
              href={b.url}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center justify-between gap-2 rounded-lg border border-line px-3 py-2 text-sm text-ink transition-colors hover:border-line-strong hover:text-accent"
            >
              <span>{b.name}</span>
              <span className="text-[11px] text-ink-mute">{b.form ? "Removal form" : "Privacy request"}</span>
            </a>
          </li>
        ))}
      </ul>
      <Link href="/blog/remove-phone-number-from-data-brokers" className="mt-3 inline-block text-xs text-ink-mute hover:text-accent">
        How to remove your number from these services →
      </Link>
    </section>
  );
}
