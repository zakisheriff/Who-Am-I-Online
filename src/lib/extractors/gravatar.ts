import { getJson } from "../http";
import { field, type Extractor } from "../checks";

export type GravatarEntry = {
  hash: string;
  profileUrl: string;
  preferredUsername?: string;
  thumbnailUrl?: string;
  displayName?: string;
  aboutMe?: string;
  currentLocation?: string;
  job_title?: string;
  company?: string;
  name?: { formatted?: string };
  accounts?: { shortname: string; url: string; username?: string; display?: string }[];
  urls?: { value: string; title?: string }[];
  emails?: { value: string; primary?: string }[];
  profileBackground?: { url?: string };
};

export function gravatarProfile(d: GravatarEntry, platform = "Gravatar") {
  return {
    site: "gravatar",
    platform,
    category: "social" as const,
    icon: "siGravatar",
    url: d.profileUrl,
    username: d.preferredUsername,
    name: d.displayName || d.name?.formatted,
    avatar: d.thumbnailUrl ? `${d.thumbnailUrl}?s=256` : undefined,
    banner: d.profileBackground?.url,
    bio: d.aboutMe,
    location: d.currentLocation,
    email: d.emails?.find((e) => e.primary === "true")?.value ?? d.emails?.[0]?.value,
    website: d.urls?.[0]?.value,
    fields: [
      ...field("Job", [d.job_title, d.company].filter(Boolean).join(" @ ")),
      ...(d.accounts ?? []).flatMap((a) => field(a.shortname, a.display ?? a.username ?? a.url, a.url)),
    ],
  };
}

export const gravatar: Extractor = {
  id: "gravatar",
  name: "Gravatar",
  category: "social",
  icon: "siGravatar",
  pattern: /^[a-z0-9_.-]{3,40}$/i,
  async run(u, { signal }) {
    const r = await getJson<{ entry?: GravatarEntry[] }>(`https://en.gravatar.com/${encodeURIComponent(u)}.json`, {
      signal,
      headers: { "User-Agent": "who-am-i-online/1.0" },
    });
    const d = r?.status === 200 ? r.data?.entry?.[0] : null;
    return d ? gravatarProfile(d) : null;
  },
};
