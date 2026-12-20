import raw from "@/data/catalog.json";
import { get } from "./http";
import { DEEP_PAGES, enrich } from "./enrich";
import { absolutize, cleanTitle, parseMeta, SEARCH_TITLE } from "./meta";
import type { Category, Profile } from "./types";

type Entry = {
  n: string;
  u: string;
  p?: string;
  c: "s" | "m" | "r";
  a?: string[];
  s?: string[];
  x?: string;
  g: string;
  t?: string[];
  k?: string;
  r?: number;
};

export const CATALOG = raw as Entry[];

const WALLS = ["Just a moment...", "Attention Required!", "Client Challenge", "Vercel Security Checkpoint", "Access denied", "DDoS-Guard"];
const GENERIC_IMAGE = /(default|placeholder|logo|og-image|opengraph|share-image|favicon)/i;

export const hostOf = (url: string) => {
  try {
    return new URL(url.replace("{u}", "x")).hostname.replace(/^www\./, "").replace(/^\{u\}\./, "");
  } catch {
    return "";
  }
};

const regexCache = new Map<string, RegExp | null>();
function allowed(e: Entry, u: string) {
  if (!e.x) return true;
  let r = regexCache.get(e.x);
  if (r === undefined) {
    try {
      r = new RegExp(e.x);
    } catch {
      r = null;
    }
    regexCache.set(e.x, r);
  }
  return r ? r.test(u) : true;
}

export function catalogMatch(e: Entry, status: number, body: string): boolean {
  const title = parseMeta(body.slice(0, 30_000)).title ?? "";
  if (WALLS.some((w) => title.startsWith(w))) return false;
  if (SEARCH_TITLE.test(title)) return false;
  if (e.c === "s" || e.c === "r") return status >= 200 && status < 300;
  // message check
  if (status >= 500 || status === 429) return false;
  if (e.a?.some((s) => body.includes(s))) return false;
  if (e.s?.length) return e.s.some((s) => body.includes(s));
  return status >= 200 && status < 300;
}

export async function checkCatalog(e: Entry, username: string, signal: AbortSignal): Promise<Profile | null> {
  if (!allowed(e, username)) return null;
  const enc = encodeURIComponent(username);
  const url = e.u.replace(/\{u\}/g, enc);
  const target = (e.p ?? e.u).replace(/\{u\}/g, enc);
  const r = await get(target, {
    signal,
    timeout: 8000,
    retry: false,
    redirect: e.c === "r" ? "manual" : "follow",
    maxBytes: DEEP_PAGES[hostOf(target)],
  });
  if (!r || !catalogMatch(e, r.status, r.text)) return null;

  const profile: Profile = {
    site: `c:${e.n}`,
    platform: e.n,
    category: e.g as Category,
    url,
    username,
    fields: e.t?.length ? [{ label: "Tags", value: e.t.slice(0, 4).join(", ") }] : undefined,
  };
  if (r.text.startsWith("<") || r.text.includes("<head")) {
    const m = parseMeta(r.text);
    profile.name = cleanTitle(m.title, e.n, username);
    if (m.description && m.description.length < 400 && !/sign up|log in|create an account/i.test(m.description)) profile.bio = m.description;
    const img = absolutize(m.image, r.url || target);
    if (img && !GENERIC_IMAGE.test(img)) profile.avatar = img;
    enrich(profile, r.text, r.url || target);
  }
  return profile;
}
