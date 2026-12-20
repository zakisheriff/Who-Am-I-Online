import { EMAIL_RE, USERNAME_RE, runSearch } from "@/lib/engine";
import type { Mode, StreamEvent } from "@/lib/types";

export const maxDuration = 300;

export async function POST(req: Request) {
  let body: { query?: unknown; mode?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const mode: Mode = body.mode === "email" ? "email" : "username";
  const query = typeof body.query === "string" ? body.query.trim().replace(/^@/, "") : "";
  if (mode === "email" ? !EMAIL_RE.test(query) : !USERNAME_RE.test(query)) {
    return Response.json({ error: mode === "email" ? "Enter a valid email address" : "Enter a valid username" }, { status: 400 });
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
