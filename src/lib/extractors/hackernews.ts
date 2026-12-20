import { getJson } from "../http";
import { field, iso, str, type Extractor } from "../checks";

type HN = { id: string; created: number; karma: number; about?: string; submitted?: number[] };

export const hackernews: Extractor = {
  id: "hackernews",
  name: "Hacker News",
  category: "community",
  icon: "siYcombinator",
  pattern: /^[a-z0-9_-]{2,15}$/i,
  async run(u, { signal }) {
    const r = await getJson<HN | null>(`https://hacker-news.firebaseio.com/v0/user/${encodeURIComponent(u)}.json`, { signal });
    const d = r?.data;
    if (!d?.id) return null;
    return {
      site: "hackernews",
      platform: "Hacker News",
      category: "community",
      icon: "siYcombinator",
      url: `https://news.ycombinator.com/user?id=${d.id}`,
      username: d.id,
      bio: str(d.about),
      posts: d.submitted?.length,
      joined: iso(d.created),
      fields: field("Karma", d.karma),
    };
  },
};
