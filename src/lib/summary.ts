import type { Profile } from "./types";

export type Summary = {
  avatars: { src: string; profile: Profile }[];
  banners: { src: string; profile: Profile }[];
  usernames: string[];
  names: string[];
  emails: string[];
  locations: string[];
  websites: string[];
  earliest?: string;
  latest?: string;
};

const uniq = (xs: (string | undefined)[], key = (s: string) => s.toLowerCase().trim()) => {
  const seen = new Map<string, string>();
  for (const x of xs) {
    if (!x) continue;
    const k = key(x);
    if (k && !seen.has(k)) seen.set(k, x.trim());
  }
  return [...seen.values()];
};

export function summarize(profiles: Profile[]): Summary {
  const avatars: Summary["avatars"] = [];
  const banners: Summary["banners"] = [];
  const seenImg = new Set<string>();
  let earliest: string | undefined;
  let latest: string | undefined;

  for (const p of profiles) {
    if (p.avatar && !seenImg.has(p.avatar)) {
      seenImg.add(p.avatar);
      avatars.push({ src: p.avatar, profile: p });
    }
    if (p.banner && !seenImg.has(p.banner)) {
      seenImg.add(p.banner);
      banners.push({ src: p.banner, profile: p });
    }
    if (p.joined && (!earliest || p.joined < earliest)) earliest = p.joined;
    const last = p.lastActive ?? p.joined;
    if (last && (!latest || last > latest)) latest = last;
  }

  return {
    avatars,
    banners,
    usernames: uniq(profiles.map((p) => p.username?.split("@")[0])),
    names: uniq(profiles.map((p) => p.name).filter((n) => n && n.length <= 60)),
    emails: uniq(profiles.map((p) => p.email)),
    locations: uniq(profiles.map((p) => p.location)),
    websites: uniq(profiles.map((p) => p.website)),
    earliest,
    latest,
  };
}
