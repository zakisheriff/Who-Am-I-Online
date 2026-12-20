import { promises as dns, lookup as sysLookup, type LookupAddress } from "node:dns";
import { AsyncLocalStorage } from "node:async_hooks";
import { Agent, fetch as ufetch } from "undici";

/** Per-check record of whether the site refused or failed to answer. */
export const checkTrace = new AsyncLocalStorage<{ blocked: boolean }>();

export function markBlocked() {
  const trace = checkTrace.getStore();
  if (trace) trace.blocked = true;
}
const WALL = /<title>\s*(Just a moment|Attention Required|Client Challenge|Access denied|Vercel Security Checkpoint|DDoS-Guard)/i;

/*
 * Thousands of hosts per search: resolve DNS with c-ares (not the 4-thread libuv pool),
 * cache answers, and fail dead hosts fast.
 */
const dnsCache = new Map<string, { addr: string; family: 4 | 6; until: number }>();
type LookupCb = (err: NodeJS.ErrnoException | null, address: string | LookupAddress[], family?: number) => void;

function fastLookup(host: string, opts: { all?: boolean } | number | LookupCb, cb?: LookupCb) {
  const done = (typeof opts === "function" ? opts : cb) as LookupCb;
  const all = typeof opts === "object" && opts?.all;
  const reply = (addr: string, family: 4 | 6) => (all ? done(null, [{ address: addr, family }]) : done(null, addr, family));
  const hit = dnsCache.get(host);
  if (hit && hit.until > Date.now()) return reply(hit.addr, hit.family);
  dns
    .resolve4(host)
    .then((a) => ({ addr: a[0], family: 4 as const }))
    .catch(() => dns.resolve6(host).then((a) => ({ addr: a[0], family: 6 as const })))
    .then((r) => {
      dnsCache.set(host, { ...r, until: Date.now() + 5 * 60_000 });
      reply(r.addr, r.family);
    })
    .catch(() => sysLookup(host, { all: !!all }, done as never));
}

const agent = new Agent({
  connect: { timeout: 5000, lookup: fastLookup as never },
  connections: 6,
  keepAliveTimeout: 4000,
  headersTimeout: 8000,
  bodyTimeout: 8000,
});

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

/** Reads at most `max` bytes, then cancels the rest of the download. */
async function readCapped(body: ReadableStream<Uint8Array> | NonNullable<Awaited<ReturnType<typeof ufetch>>["body"]>, max: number): Promise<string> {
  const reader = body.getReader();
  const dec = new TextDecoder();
  let out = "";
  let size = 0;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      out += dec.decode(value, { stream: true });
      if (size >= max) {
        await reader.cancel().catch(() => {});
        break;
      }
    }
  } catch {
    // aborted mid-body: keep what arrived
  }
  return out + dec.decode();
}

export type FetchResult = {
  status: number;
  url: string;
  text: string;
  ok: boolean;
};

export async function get(
  url: string,
  opts: Parameters<typeof getOnce>[1] & { retry?: boolean } = {},
): Promise<FetchResult | null> {
  const first = await getOnce(url, opts);
  const trace = checkTrace.getStore();
  const mark = (r: FetchResult | null) => {
    if (trace && (!r || r.status === 403 || r.status === 429 || r.status >= 500 || WALL.test(r.text.slice(0, 4000)))) trace.blocked = true;
    else if (trace) trace.blocked = false;
    return r;
  };
  if (opts.retry === false || opts.signal?.aborted) return mark(first);
  if (first && first.status !== 429 && first.status < 500) return mark(first);
  await new Promise((r) => setTimeout(r, 700 + Math.random() * 600));
  if (opts.signal?.aborted) return mark(first);
  return mark((await getOnce(url, opts)) ?? first);
}

async function getOnce(
  url: string,
  opts: { signal?: AbortSignal; timeout?: number; maxBytes?: number; headers?: Record<string, string>; method?: string; body?: string; redirect?: RequestRedirect } = {},
): Promise<FetchResult | null> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), opts.timeout ?? 9000);
  const onAbort = () => ctrl.abort();
  opts.signal?.addEventListener("abort", onAbort);
  try {
    const res = await ufetch(url, {
      dispatcher: agent,
      method: opts.method ?? "GET",
      body: opts.body,
      redirect: opts.redirect ?? "follow",
      signal: ctrl.signal,
      headers: {
        "User-Agent": UA,
        Accept: "text/html,application/json;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
        ...opts.headers,
      },
    });
    const text = res.status === 204 || !res.body ? "" : await readCapped(res.body, opts.maxBytes ?? 160_000);
    return { status: res.status, url: res.url, text, ok: res.ok };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
    opts.signal?.removeEventListener("abort", onAbort);
  }
}

export async function getJson<T = unknown>(
  url: string,
  opts: Parameters<typeof get>[1] = {},
): Promise<{ status: number; data: T | null } | null> {
  const r = await get(url, { ...opts, headers: { Accept: "application/json", ...opts.headers } });
  if (!r) return null;
  try {
    return { status: r.status, data: JSON.parse(r.text) as T };
  } catch {
    return { status: r.status, data: null };
  }
}
