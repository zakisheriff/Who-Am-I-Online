import { get } from "./http";
import { DEEP_PAGES, enrich } from "./enrich";
import { absolutize, cleanTitle, parseMeta, SEARCH_TITLE } from "./meta";
import type { SiteDef } from "./sites";
import type { Profile } from "./types";

/** Bot walls and challenge pages are never treated as a profile. */
const WALL_TITLES = ["Client Challenge", "Just a moment...", "Attention Required! | Cloudflare", "Vercel Security Checkpoint", "Access Denied", "Security Check"];

const GENERIC_IMAGE = /(default|placeholder|logo|og-image|opengraph|share|social|brand|favicon|static\/images)/i;

export function fill(tpl: string, u: string) {
  return tpl.replace(/\{u\}/g, encodeURIComponent(u));
}

export function matches(site: SiteDef, status: number, finalUrl: string, body: string, u: string): boolean {
  const ok = site.okStatus ?? [200];
  if (!ok.includes(status)) return false;
  if (!site.anyUrl) {
    const want = u.toLowerCase();
    let path = finalUrl.toLowerCase();
    try {
      path = decodeURIComponent(path);
    } catch {}
    if (!path.includes(want) && !path.includes(want.replace(/ /g, "+")) && !path.includes(want.replace(/ /g, "%20"))) return false;
  }
  if (site.rejectUrl?.some((s) => finalUrl.includes(s))) return false;
  const title = parseMeta(body.slice(0, site.maxBytes ?? 40_000)).title ?? "";
  if (WALL_TITLES.some((t) => title.startsWith(t)) || site.deadTitles?.includes(title)) return false;
  if (SEARCH_TITLE.test(title)) return false;
  if (site.absent?.some((s) => body.includes(s))) return false;
  if (site.present && !site.present.some((s) => body.includes(s))) return false;
  return true;
}

export async function probe(site: SiteDef, username: string, signal: AbortSignal): Promise<Profile | null> {
  if (site.pattern && !site.pattern.test(username)) return null;
  const u = site.lower ? username.toLowerCase() : username;
  const target = fill(site.probe ?? site.url, u);
  const r = await get(target, { signal, maxBytes: site.maxBytes ?? DEEP_PAGES[new URL(target).hostname] });
  if (!r || !matches(site, r.status, r.url || target, r.text, u)) return null;

  const url = fill(site.url, u);
  const profile: Profile = {
    site: site.id,
    platform: site.name,
    category: site.category,
    icon: site.icon,
    url,
    username: u,
  };

  if (site.meta !== false) {
    const m = parseMeta(r.text);
    profile.name = cleanTitle(m.title, site.name, username);
    const bio = m.description;
    if (bio && !/sign up|log in|join .* today|create an account/i.test(bio)) profile.bio = bio.length > 400 ? `${bio.slice(0, 397)}…` : bio;
    const img = absolutize(m.image, r.url || target);
    if (img && !GENERIC_IMAGE.test(img)) profile.avatar = img;
  }
  if (site.meta !== false) enrich(profile, r.text, r.url || target);
  return profile;
}
