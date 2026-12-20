import { getJson } from "../http";
import { field, iso, type Extractor } from "../checks";

type Dev = {
  username: string;
  name: string;
  summary: string | null;
  location: string | null;
  website_url: string | null;
  joined_at: string;
  profile_image: string;
  twitter_username: string | null;
  github_username: string | null;
};

export const devto: Extractor = {
  id: "devto",
  name: "DEV",
  category: "writing",
  icon: "siDevdotto",
  pattern: /^[a-z0-9_]{2,30}$/i,
  async run(u, { signal }) {
    const r = await getJson<Dev>(`https://dev.to/api/users/by_username?url=${encodeURIComponent(u)}`, { signal });
    const d = r?.status === 200 ? r.data : null;
    if (!d?.username) return null;
    return {
      site: "devto",
      platform: "DEV",
      category: "writing",
      icon: "siDevdotto",
      url: `https://dev.to/${d.username}`,
      username: d.username,
      name: d.name,
      avatar: d.profile_image,
      bio: d.summary ?? undefined,
      location: d.location ?? undefined,
      website: d.website_url ?? undefined,
      joined: iso(d.joined_at),
      fields: [
        ...field("GitHub", d.github_username, d.github_username ? `https://github.com/${d.github_username}` : undefined),
        ...field("X", d.twitter_username, d.twitter_username ? `https://x.com/${d.twitter_username}` : undefined),
      ],
    };
  },
};
