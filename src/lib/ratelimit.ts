import { createHash } from "node:crypto";

/**
 * Per-visitor search limits, kept in this server instance's memory only.
 * Visitors are keyed by a salted hash of their IP, so no address is kept.
 * Instances are short-lived and not shared, so this is a brake on abuse,
 * not an exact quota.
 */
const WINDOW_MS = 2 * 60_000;
const MAX_PER_WINDOW = 20;
const MAX_ACTIVE_PER_VISITOR = 2;
const MAX_ACTIVE_TOTAL = 24;

const salt = Math.random().toString(36);
const visitors = new Map<string, { starts: number[]; active: number }>();
let activeTotal = 0;

export function visitorKey(req: Request) {
  const ip = req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  return createHash("sha256").update(salt + ip).digest("hex").slice(0, 24);
}

export type Slot = { ok: true; release: () => void } | { ok: false; message: string; retryAfter: number };

export function takeSlot(key: string): Slot {
  const now = Date.now();
  const v = visitors.get(key) ?? { starts: [], active: 0 };
  v.starts = v.starts.filter((t) => now - t < WINDOW_MS);

  if (activeTotal >= MAX_ACTIVE_TOTAL) return { ok: false, message: "Lots of people are searching right now. Try again in a minute.", retryAfter: 60 };
  if (v.active >= MAX_ACTIVE_PER_VISITOR) return { ok: false, message: "A search is already running. Let it finish or stop it first.", retryAfter: 30 };
  if (v.starts.length >= MAX_PER_WINDOW) {
    const retryAfter = Math.ceil((WINDOW_MS - (now - v.starts[0])) / 1000);
    const wait = retryAfter < 60 ? `${retryAfter}s` : `${Math.ceil(retryAfter / 60)} min`;
    return { ok: false, message: `That's a lot of searches. Try again in ${wait}.`, retryAfter };
  }

  v.starts.push(now);
  v.active++;
  activeTotal++;
  visitors.set(key, v);
  let released = false;
  return {
    ok: true,
    release() {
      if (released) return;
      released = true;
      v.active = Math.max(0, v.active - 1);
      activeTotal = Math.max(0, activeTotal - 1);
    },
  };
}

// Drop idle visitors now and then so the map stays small.
setInterval(() => {
  const now = Date.now();
  for (const [k, v] of visitors) if (!v.active && v.starts.every((t) => now - t >= WINDOW_MS)) visitors.delete(k);
}, WINDOW_MS).unref?.();
