import { EMAIL_RE, PHONE_RE, USERNAME_RE, phoneDigits, runSearch } from "@/lib/engine";
import { takeSlot, visitorKey } from "@/lib/ratelimit";
import type { Mode, StreamEvent } from "@/lib/types";

/** A search stops itself after SEARCH_BUDGET_MS; this leaves headroom to close the stream. */
export const maxDuration = 75;
const SEARCH_BUDGET_MS = 60_000;

export async function POST(req: Request) {
  let body: { query?: unknown; mode?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const mode: Mode = body.mode === "email" ? "email" : body.mode === "phone" ? "phone" : "username";
  const raw = typeof body.query === "string" ? body.query.trim().replace(/^@/, "") : "";
  const query = mode === "username" ? raw.replace(/\s+/g, "") : raw;
  const valid =
    mode === "email"
      ? EMAIL_RE.test(query)
      : mode === "phone"
        ? PHONE_RE.test(query) && phoneDigits(query).length >= 7 && phoneDigits(query).length <= 15
        : USERNAME_RE.test(query);
  if (!valid) {
    const message =
      mode === "email"
        ? "Enter a valid email address"
        : mode === "phone"
          ? "Enter a valid phone number (e.g. +14155550123)"
          : "Enter a valid username";
    return Response.json({ error: message }, { status: 400 });
  }

  const slot = takeSlot(visitorKey(req));
  if (!slot.ok) {
    return Response.json({ error: slot.message }, { status: 429, headers: { "Retry-After": String(slot.retryAfter) } });
  }

  const ctrl = new AbortController();
  req.signal.addEventListener("abort", () => ctrl.abort());
  let timedOut = false;
  const budget = setTimeout(() => {
    timedOut = true;
    ctrl.abort();
  }, SEARCH_BUDGET_MS);
  ctrl.signal.addEventListener("abort", () => {
    clearTimeout(budget);
    slot.release();
  });
  const enc = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const started = Date.now();
      let checked = 0;
      let found = 0;
      const emit = (e: StreamEvent) => {
        if (e.type === "progress") checked = e.checked;
        else if (e.type === "hit") found++;
        try {
          controller.enqueue(enc.encode(`${JSON.stringify(e)}\n`));
        } catch {
          ctrl.abort();
        }
      };
      try {
        await runSearch({ query, mode, signal: ctrl.signal, emit });
        // Hitting the time budget aborts the search, which then sends no "done": send it here.
        if (timedOut) emit({ type: "done", checked, found, ms: Date.now() - started });
      } catch (err) {
        emit({ type: "error", message: err instanceof Error ? err.message : "Search failed" });
      } finally {
        clearTimeout(budget);
        slot.release();
        try {
          controller.close();
        } catch {}
      }
    },
    cancel() {
      ctrl.abort();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-store, no-transform",
      "X-Accel-Buffering": "no",
    },
  });
}
