const FULLENRICH_BASE = "https://app.fullenrich.com/api/v2/contact/enrich/bulk";
const LINKEDIN_IN_RE = /^https?:\/\/(?:[a-z]+\.)?linkedin\.com\/in\/[^/?#\s]+/i;

export const maxDuration = 60;

type PhoneEntry = {
  number?: string;
  region?: string;
  line_type?: string;
};

type BulkPollResponse = {
  status?: string;
  data?: Array<{
    contact_info?: {
      most_probable_phone?: PhoneEntry;
      phones?: PhoneEntry[];
    };
  }>;
};

export type FoundPhone = {
  number: string;
  region?: string;
  lineType?: string;
};

function extractPhones(payload: BulkPollResponse): FoundPhone[] {
  const seen = new Set<string>();
  const out: FoundPhone[] = [];
  for (const item of payload.data ?? []) {
    const info = item.contact_info;
    if (!info) continue;
    const candidates = [info.most_probable_phone, ...(info.phones ?? [])];
    for (const c of candidates) {
      const num = c?.number?.trim();
      if (!num || seen.has(num)) continue;
      seen.add(num);
      out.push({ number: num, region: c?.region, lineType: c?.line_type });
    }
  }
  return out;
}

const sleep = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    if (signal.aborted) return reject(new Error("Aborted"));
    const t = setTimeout(() => {
      signal.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(t);
      reject(new Error("Aborted"));
    };
    signal.addEventListener("abort", onAbort, { once: true });
  });

export async function POST(req: Request) {
  const apiKey = process.env.FULLENRICH_API_KEY?.trim();
  if (!apiKey) {
    return Response.json(
      { configured: false, error: "FULLENRICH_API_KEY is not configured on the server." },
      { status: 503 },
    );
  }

  let body: { linkedinUrl?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const rawUrl = typeof body.linkedinUrl === "string" ? body.linkedinUrl.trim() : "";
  if (!LINKEDIN_IN_RE.test(rawUrl)) {
    return Response.json({ error: "Provide a valid LinkedIn /in/ profile URL." }, { status: 400 });
  }

  const headers = {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  };

  const startRes = await fetch(FULLENRICH_BASE, {
    method: "POST",
    headers,
    body: JSON.stringify({
      name: "whoami-exposure-check",
      data: [{ linkedin_url: rawUrl }],
    }),
    signal: req.signal,
    cache: "no-store",
  });

  if (!startRes.ok) {
    const msg = startRes.status === 401 || startRes.status === 403
      ? "FullEnrich API key was rejected."
      : `FullEnrich request failed (${startRes.status}).`;
    return Response.json({ configured: true, error: msg }, { status: 502 });
  }

  const startJson = (await startRes.json()) as { enrichment_id?: string };
  const enrichmentId = startJson.enrichment_id;
  if (!enrichmentId) {
    return Response.json({ configured: true, error: "FullEnrich did not return an enrichment ID." }, { status: 502 });
  }

  // Poll up to ~36s for the waterfall enrichment job to finish.
  for (let i = 0; i < 18; i++) {
    await sleep(2000, req.signal);
    const pollRes = await fetch(`${FULLENRICH_BASE}/${encodeURIComponent(enrichmentId)}`, {
      headers,
      signal: req.signal,
      cache: "no-store",
    });
    if (!pollRes.ok) continue;
    const pollData = (await pollRes.json()) as BulkPollResponse;
    const status = (pollData.status ?? "").toLowerCase();
    const phones = extractPhones(pollData);
    if (phones.length > 0 || status === "completed" || status === "finished" || status === "done" || status === "failed") {
      return Response.json({ configured: true, status, phones });
    }
  }

  return Response.json({ configured: true, status: "timeout", phones: [] });
}
