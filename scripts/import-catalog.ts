/*
 * Builds src/data/catalog.json from the MIT-licensed maigret site database
 * (https://github.com/soxoj/maigret, maigret/resources/data.json).
 *
 *   npx tsx scripts/import-catalog.ts path/to/data.json
 *
 * Only plain, public, unauthenticated GET checks are kept. Entries that need
 * cookies, tokens, Tor/I2P, POST bodies, or that sit behind bot protection are dropped.
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

type Raw = {
  url?: string;
  urlMain?: string;
  urlSubpath?: string;
  urlProbe?: string;
  checkType?: "status_code" | "message" | "response_url";
  presenseStrs?: string[];
  absenceStrs?: string[];
  regexCheck?: string;
  tags?: string[];
  alexaRank?: number;
  disabled?: boolean;
  engine?: string;
  headers?: Record<string, string>;
  protection?: unknown;
  type?: string;
  protocol?: string;
  requestMethod?: string;
  requestPayload?: unknown;
  usernameClaimed?: string;
  ignore403?: boolean;
};

export type CatalogEntry = {
  n: string; // name
  u: string; // public profile url with {u}
  p?: string; // probe url when different
  c: "s" | "m" | "r"; // status | message | redirect
  a?: string[]; // absence strings
  s?: string[]; // presence strings
  x?: string; // username regex
  g: string; // category
  t?: string[]; // tags
  k?: string; // claimed username for testing
  r?: number; // rank
};

const SAFE_HEADERS = new Set(["user-agent", "accept", "accept-language", "referer"]);

const CATEGORY: [string[], string][] = [
  [["porn", "erotic"], "adult"],
  [["dating"], "dating"],
  [["gaming"], "gaming"],
  [["coding", "hacking"], "dev"],
  [["music"], "music"],
  [["video", "streaming", "movies"], "video"],
  [["art", "photo", "design"], "art"],
  [["blog", "writing", "books", "news"], "writing"],
  [["career", "business"], "professional"],
  [["finance", "crypto", "gambling"], "finance"],
  [["shopping"], "shopping"],
  [["social"], "social"],
  [["forum", "discussion"], "forum"],
  [["tech"], "dev"],
];

const PRIORITY = new Set([
  "porn", "erotic", "dating", "social", "gaming", "coding", "career", "business", "finance", "crypto",
  "streaming", "music", "video", "photo", "art", "blog", "hacking", "gambling", "shopping", "books",
  "anime", "sport", "travel", "writing", "design", "sharing", "apps", "movies", "education",
]);

function category(tags: string[]) {
  for (const [keys, cat] of CATEGORY) if (tags.some((t) => keys.includes(t))) return cat;
  return "other";
}

function fillTemplate(t: string, site: Raw) {
  return t
    .replace(/\{urlMain\}/g, (site.urlMain ?? "").replace(/\/$/, ""))
    .replace(/\{urlSubpath\}/g, site.urlSubpath ?? "")
    .replace(/\{username\}/g, "{u}")
    .replace(/([^:])\/\//g, "$1/");
}

function main() {
  const src = process.argv[2];
  if (!src) throw new Error("usage: import-catalog.ts data.json");
  const db = JSON.parse(readFileSync(src, "utf8")) as {
    sites: Record<string, Raw>;
    engines: Record<string, { site: Raw }>;
  };

  const out: CatalogEntry[] = [];
  const seen = new Set<string>();
  const skipped: Record<string, number> = {};
  const skip = (why: string) => (skipped[why] = (skipped[why] ?? 0) + 1);

  for (const [name, raw] of Object.entries(db.sites)) {
    const site: Raw = raw.engine ? { ...db.engines[raw.engine]?.site, ...raw } : raw;
    if (site.disabled) { skip("disabled"); continue; }
    if (site.type || site.protocol) { skip("non-username"); continue; }
    if (site.requestMethod && site.requestMethod !== "GET") { skip("post"); continue; }
    if (site.requestPayload) { skip("post"); continue; }
    if (site.protection) { skip("protected"); continue; }
    if (site.headers && Object.keys(site.headers).some((h) => !SAFE_HEADERS.has(h.toLowerCase().replace(/^'/, "")))) {
      skip("auth-headers");
      continue;
    }
    if (!site.checkType || !site.url) { skip("incomplete"); continue; }
    const tags = site.tags ?? [];
    const rank = site.alexaRank;
    const keep = (rank && rank <= 200_000) || (!raw.engine && tags.some((t) => PRIORITY.has(t)));
    if (!keep) { skip("low-signal"); continue; }

    const u = fillTemplate(site.url, site);
    const p = site.urlProbe ? fillTemplate(site.urlProbe, site) : undefined;
    if (!u.includes("{u}") || !/^https?:\/\//.test(u) || /\{[a-zA-Z]+\}/.test(u.replace("{u}", ""))) {
      skip("bad-url");
      continue;
    }
    const key = u.toLowerCase();
    if (seen.has(key)) { skip("duplicate"); continue; }
    seen.add(key);

    if (site.regexCheck) {
      try {
        new RegExp(site.regexCheck);
      } catch {
        delete site.regexCheck;
      }
    }

    const e: CatalogEntry = {
      n: name,
      u,
      c: site.checkType === "status_code" ? "s" : site.checkType === "message" ? "m" : "r",
      g: category(tags),
    };
    if (p && p !== u) e.p = p;
    if (site.absenceStrs?.length) e.a = site.absenceStrs;
    if (site.presenseStrs?.length) e.s = site.presenseStrs;
    if (site.regexCheck) e.x = site.regexCheck;
    const shortTags = tags.filter((t) => t.length > 2);
    if (shortTags.length) e.t = shortTags;
    if (site.usernameClaimed) e.k = site.usernameClaimed;
    if (rank) e.r = rank;
    out.push(e);
  }

  out.sort((a, b) => (a.r ?? 9e9) - (b.r ?? 9e9));
  mkdirSync("src/data", { recursive: true });
  writeFileSync("src/data/catalog.json", JSON.stringify(out));
  const cats: Record<string, number> = {};
  out.forEach((e) => (cats[e.g] = (cats[e.g] ?? 0) + 1));
  console.log(`kept ${out.length}`, cats);
  console.log("skipped", skipped);
}

main();
