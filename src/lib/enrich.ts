import { field, iso, num, str } from "./checks";
import { absolutize, decode } from "./meta";
import type { Profile } from "./types";

/**
 * Fills a confirmed profile with whatever public detail its page already carries:
 * schema.org JSON-LD, Next.js page data and a few site-specific hydration blobs.
 * Only reads the page we fetched for the check, so it costs no extra requests.
 * Never overwrites a value an earlier, more specific source set.
 */

/** Hosts whose detail sits deep in the page, so the check reads further. */
export const DEEP_PAGES: Record<string, number> = {
  "linktr.ee": 600_000,
  "soundcloud.com": 400_000,
  "poshmark.com": 900_000,
  "www.deviantart.com": 1_700_000,
};

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => !!v && typeof v === "object" && !Array.isArray(v);

function scripts(html: string, re: RegExp): string[] {
  const out: string[] = [];
  for (const m of html.matchAll(re)) out.push(m[1]);
  return out;
}

function tryJson(s: string): unknown {
  try {
    return JSON.parse(s);
  } catch {
    return undefined;
  }
}

function set<K extends keyof Profile>(p: Profile, k: K, v: Profile[K] | undefined) {
  if (v === undefined || v === null || (typeof v === "string" && !v)) return;
  if (p[k] === undefined || p[k] === null || p[k] === "") p[k] = v;
}

function addField(p: Profile, label: string, value: unknown, href?: string) {
  const f = field(label, value, href);
  if (!f.length) return;
  p.fields ??= [];
  if (p.fields.some((x) => x.label === label && x.value === f[0].value)) return;
  p.fields.push(...f);
}

const place = (v: unknown): string | undefined => {
  if (typeof v === "string") return str(v);
  if (!isObj(v)) return undefined;
  if (isObj(v.address)) return place(v.address);
  const parts = [v.addressLocality, v.addressRegion, v.addressCountry, v.name].map((x) => (isObj(x) ? str(x.name) : str(x)));
  return [...new Set(parts.filter(Boolean))].join(", ") || undefined;
};

const STAT: [RegExp, keyof Profile][] = [
  [/follow(?!ing)|subscribe/i, "followers"],
  [/write|post|create|upload/i, "posts"],
  [/like/i, "likes"],
];

function fromLd(p: Profile, node: Obj, base: string) {
  const t = ([] as unknown[]).concat(node["@type"] ?? []).map(String);
  if (t.includes("ProfilePage") && isObj(node.mainEntity)) {
    set(p, "joined", iso(str(node.dateCreated)));
    set(p, "lastActive", iso(str(node.dateModified)));
    return fromLd(p, node.mainEntity, base);
  }
  if (!t.some((x) => x === "Person" || x === "Organization")) return;
  set(p, "name", str(node.name));
  set(p, "bio", str(node.description));
  const img = isObj(node.image) ? str(node.image.url) : str(node.image);
  set(p, "avatar", img ? absolutize(img, base) : undefined);
  set(p, "location", place(node.homeLocation) ?? place(node.address));
  set(p, "joined", iso(str(node.dateCreated)));
  const alt = str(node.alternateName);
  if (alt && alt !== p.username && !alt.toLowerCase().includes(p.platform.toLowerCase())) addField(p, "Also known as", alt);
  if (str(node.jobTitle)) addField(p, "Job title", node.jobTitle);
  if (isObj(node.worksFor)) addField(p, "Works for", node.worksFor.name);
  for (const s of ([] as unknown[]).concat(node.interactionStatistic ?? [])) {
    if (!isObj(s)) continue;
    const kind = isObj(s.interactionType) ? String(s.interactionType["@type"] ?? "") : String(s.interactionType ?? "");
    const n = num(s.userInteractionCount);
    const hit = STAT.find(([re]) => re.test(kind));
    if (hit && n !== undefined) set(p, hit[1], n as never);
  }
  for (const link of ([] as unknown[]).concat(node.sameAs ?? [])) {
    const u = str(link);
    if (u?.startsWith("http")) addField(p, "Linked", u.replace(/^https?:\/\/(www\.)?/, ""), u);
  }
}

function jsonLd(p: Profile, html: string, base: string) {
  for (const raw of scripts(html, /<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    const d = tryJson(raw.trim());
    const nodes = ([] as unknown[]).concat(isObj(d) && Array.isArray(d["@graph"]) ? d["@graph"] : d ?? []);
    for (const n of nodes) if (isObj(n)) fromLd(p, n, base);
  }
}

/** Common key names across sites' own user objects. */
function fromUser(p: Profile, u: Obj, base: string) {
  const pick = (...keys: string[]) => keys.map((k) => u[k]).find((v) => v !== undefined && v !== null && v !== "");
  set(p, "name", str(pick("full_name", "fullName", "displayName", "display_name", "pageTitle", "name")));
  set(p, "bio", str(pick("description", "bio", "about", "userGeneratedBio")));
  const av = str(pick("avatar_url", "avatarUrl", "profilePictureUrl", "profile_image_url", "avatar", "picture"));
  if (av && !/default_avatar|default-avatar|blank/i.test(av)) set(p, "avatar", absolutize(av, base));
  set(p, "followers", num(pick("followers_count", "followersCount", "followerCount", "followers")));
  set(p, "following", num(pick("followings_count", "following_count", "followingCount", "following")));
  set(p, "posts", num(pick("track_count", "post_count", "postsCount", "postCount", "uploads")));
  set(p, "likes", num(pick("likes_count", "likesCount", "public_favorites_count")));
  const city = str(pick("city"));
  const country = str(pick("country_code", "countryCode", "country"));
  set(p, "location", [city, country].filter(Boolean).join(", ") || str(pick("location")));
  const created = pick("created_at", "createdAt", "joinDate", "date_joined", "registered");
  set(p, "joined", iso(typeof created === "number" ? created : str(created), typeof created === "number" && created > 1e11 ? "ms" : "s"));
  const updated = pick("last_modified", "updatedAt", "updated_at", "lastSeen", "last_active");
  set(p, "lastActive", iso(typeof updated === "number" ? updated : str(updated), typeof updated === "number" && updated > 1e11 ? "ms" : "s"));
  if (u.verified === true || u.isVerified === true) p.verified = true;
  addField(p, "Profile ID", typeof u.id === "number" || typeof u.id === "string" ? String(u.id) : undefined);
  addField(p, "Playlists", num(pick("playlist_count")));
  addField(p, "Timezone", str(pick("timezone")));
}

function linktree(p: Profile, html: string, base: string) {
  const raw = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/)?.[1];
  const d = raw ? tryJson(raw) : undefined;
  const pp = isObj(d) && isObj(d.props) && isObj(d.props.pageProps) ? d.props.pageProps : undefined;
  if (!pp) return;
  if (isObj(pp.account)) {
    const a = pp.account;
    if (str(a.pageTitle)) p.name = str(a.pageTitle);
    if (p.bio && /make your link do more/i.test(p.bio)) delete p.bio;
    fromUser(p, a, base);
  }
  for (const l of Array.isArray(pp.links) ? pp.links : []) {
    if (isObj(l) && str(l.url)?.startsWith("http")) addField(p, str(l.title) ?? "Link", decode(String(l.url)).replace(/^https?:\/\/(www\.)?/, "").split("?")[0], String(l.url));
  }
}

function soundcloud(p: Profile, html: string, base: string) {
  const raw = html.match(/window\.__sc_hydration = (\[[\s\S]*?\]);<\/script>/)?.[1];
  const d = raw ? tryJson(raw) : undefined;
  for (const x of Array.isArray(d) ? d : []) if (isObj(x) && x.hydratable === "user" && isObj(x.data)) fromUser(p, x.data, base);
}

/** Generic Next.js page data: look one level into pageProps for a user-shaped object. */
function nextData(p: Profile, html: string, base: string) {
  const raw = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/)?.[1];
  const d = raw ? tryJson(raw) : undefined;
  const pp = isObj(d) && isObj(d.props) && isObj(d.props.pageProps) ? d.props.pageProps : undefined;
  if (!pp) return;
  for (const k of ["user", "profile", "account", "member", "creator", "userProfile"]) if (isObj(pp[k])) return fromUser(p, pp[k] as Obj, base);
}

const SITE_PARSERS: Record<string, (p: Profile, html: string, base: string) => void> = {
  "linktr.ee": linktree,
  "soundcloud.com": soundcloud,
};

export function enrich(p: Profile, html: string, url: string): Profile {
  let host = "";
  try {
    host = new URL(url).hostname;
  } catch {
    return p;
  }
  try {
    SITE_PARSERS[host]?.(p, html, url);
    jsonLd(p, html, url);
    if (!SITE_PARSERS[host]) nextData(p, html, url);
  } catch {
    // Detail is best effort; the hit itself stands.
  }
  if (p.fields && !p.fields.length) delete p.fields;
  return p;
}
