const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

export type FetchResult = {
  status: number;
  url: string;
  text: string;
  ok: boolean;
};

export async function get(
  url: string,
  opts: { signal?: AbortSignal; timeout?: number; headers?: Record<string, string>; method?: string; body?: string; redirect?: RequestRedirect } = {},
): Promise<FetchResult | null> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), opts.timeout ?? 9000);
  const onAbort = () => ctrl.abort();
  opts.signal?.addEventListener("abort", onAbort);
  try {
    const res = await fetch(url, {
      method: opts.method ?? "GET",
      body: opts.body,
      redirect: opts.redirect ?? "follow",
      signal: ctrl.signal,
      cache: "no-store",
      headers: {
        "User-Agent": UA,
        Accept: "text/html,application/json;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
        ...opts.headers,
      },
    });
    const text = res.status === 204 ? "" : (await res.text()).slice(0, 600_000);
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
