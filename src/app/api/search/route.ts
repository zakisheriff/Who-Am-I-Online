import { EMAIL_RE, PHONE_RE, USERNAME_RE, phoneDigits, runSearch } from "@/lib/engine";
import type { Mode, StreamEvent } from "@/lib/types";

export const maxDuration = 300;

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

  const ctrl = new AbortController();
  req.signal.addEventListener("abort", () => ctrl.abort());
  const enc = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const emit = (e: StreamEvent) => {
        try {
          controller.enqueue(enc.encode(`${JSON.stringify(e)}\n`));
        } catch {
          ctrl.abort();
        }
      };
      try {
        await runSearch({ query, mode, signal: ctrl.signal, emit });
      } catch (err) {
        emit({ type: "error", message: err instanceof Error ? err.message : "Search failed" });
      } finally {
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
