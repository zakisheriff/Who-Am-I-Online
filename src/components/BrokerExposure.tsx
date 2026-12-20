"use client";

import Link from "next/link";
import { useState } from "react";
import { BROKERS, WORK_HINT } from "@/lib/brokers";
import type { Profile } from "@/lib/types";
import Icon from "./Icon";

type FoundPhone = {
  number: string;
  region?: string;
  lineType?: string;
};

type LookupState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "done"; phones: FoundPhone[] }
  | { status: "unconfigured"; message: string }
  | { status: "error"; message: string };

const LINKEDIN_IN_RE = /linkedin\.com\/in\/[^/?#\s]+/i;

/**
 * Checks whether a LinkedIn profile was found, lets the user run a live FullEnrich
 * phone lookup (when FULLENRICH_API_KEY is configured) to confirm if any exposed
 * number is theirs, and links to each broker's removal page.
 */
export default function BrokerExposure({ profiles }: { profiles: Profile[] }) {
  const linked = profiles.filter((p) => p.category === "professional" || WORK_HINT.test(p.url) || p.fields?.some((f) => WORK_HINT.test(f.href ?? "")));
  const linkedinUrl =
    profiles.find((p) => LINKEDIN_IN_RE.test(p.url))?.url ??
    profiles.flatMap((p) => p.fields ?? []).find((f) => LINKEDIN_IN_RE.test(f.href ?? ""))?.href;

  const [lookup, setLookup] = useState<LookupState>({ status: "idle" });
  const [confirm, setConfirm] = useState<Record<string, "mine" | "not-mine">>({});

  if (!linked.length) return null;
  const names = [...new Set(linked.map((p) => p.platform))].slice(0, 4).join(", ");

  async function checkFullEnrich() {
    if (!linkedinUrl) return;
    setLookup({ status: "loading" });
    try {
      const res = await fetch("/api/enrich-phone", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ linkedinUrl }),
      });
      const data = (await res.json()) as { configured?: boolean; phones?: FoundPhone[]; error?: string };
      if (res.status === 503 || data.configured === false) {
        setLookup({ status: "unconfigured", message: data.error ?? "FullEnrich API key is not configured on the server." });
        return;
      }
      if (!res.ok) {
        setLookup({ status: "error", message: data.error ?? "Lookup failed." });
        return;
      }
      setLookup({ status: "done", phones: data.phones ?? [] });
    } catch {
      setLookup({ status: "error", message: "Could not reach the lookup endpoint." });
    }
  }

  return (
    <section className="panel mt-6 rounded-xl p-5" aria-label="Phone number exposure">
      <h2 className="flex items-center gap-2 font-display text-xl tracking-[var(--display-tracking)] text-accent">
        <Icon name="shield" size={18} />
        Contact-broker exposure
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-dim">
        Contact-data services match work profiles like <b className="text-ink">{names}</b> to personal phone numbers and emails, then sell them to anyone with
        an account.
      </p>

      {linkedinUrl && (
        <div className="mt-4 rounded-lg border border-line p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-ink-dim">
              LinkedIn found: <span className="font-mono text-ink">{linkedinUrl}</span>
            </div>
            <button
              type="button"
              onClick={checkFullEnrich}
              disabled={lookup.status === "loading"}
              className="rounded-lg border border-line-strong px-3 py-1.5 text-xs font-medium text-accent transition-colors hover:bg-accent/10 disabled:opacity-50"
            >
              {lookup.status === "loading" ? "Checking FullEnrich..." : "Check phone number via FullEnrich"}
            </button>
          </div>

          {lookup.status === "done" && lookup.phones.length === 0 && (
            <p className="mt-3 text-xs text-ink-dim">No phone number was returned by FullEnrich for this LinkedIn profile.</p>
          )}

          {lookup.status === "done" && lookup.phones.length > 0 && (
            <ul className="mt-3 space-y-2">
              {lookup.phones.map((ph) => {
                const state = confirm[ph.number];
                return (
                  <li key={ph.number} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line px-3 py-2 text-sm">
                    <div>
                      <span className="font-mono font-semibold text-ink">{ph.number}</span>
                      {(ph.lineType || ph.region) && (
                        <span className="ml-2 text-xs text-ink-mute">
                          {[ph.lineType, ph.region].filter(Boolean).join(" · ")}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-ink-dim">Is this yours?</span>
                      <button
                        type="button"
                        onClick={() => setConfirm((c) => ({ ...c, [ph.number]: "mine" }))}
                        className={`rounded border px-2 py-1 transition-colors ${
                          state === "mine" ? "border-danger text-danger" : "border-line text-ink-dim hover:border-line-strong hover:text-ink"
                        }`}
                      >
                        Yes, mine
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirm((c) => ({ ...c, [ph.number]: "not-mine" }))}
                        className={`rounded border px-2 py-1 transition-colors ${
                          state === "not-mine" ? "border-accent text-accent" : "border-line text-ink-dim hover:border-line-strong hover:text-ink"
                        }`}
                      >
                        Not mine
                      </button>
                    </div>
                    {state === "mine" && (
                      <p className="w-full text-xs text-danger">
                        Confirmed exposed. Use the removal forms below to request deletion from these brokers.
                      </p>
                    )}
                    {state === "not-mine" && (
                      <p className="w-full text-xs text-ink-mute">
                        Marked as not your number (this may belong to someone else with a similar profile).
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          {lookup.status === "unconfigured" && (
            <p className="mt-3 text-xs text-ink-mute">
              Live FullEnrich lookup requires a <code className="text-ink">FULLENRICH_API_KEY</code> on the server. You can still use the opt-out links below to check or remove your data.
            </p>
          )}

          {lookup.status === "error" && <p className="mt-3 text-xs text-danger">{lookup.message}</p>}
        </div>
      )}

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
        How to remove your number from these services
      </Link>
    </section>
  );
}
