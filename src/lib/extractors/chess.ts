import { getJson } from "../http";
import { field, iso, type Extractor } from "../checks";

type C = {
  username: string;
  url: string;
  name?: string;
  avatar?: string;
  title?: string;
  followers?: number;
  country?: string;
  location?: string;
  joined?: number;
  last_online?: number;
  status?: string;
  league?: string;
  twitch_url?: string;
  verified?: boolean;
};
type Stats = Record<string, { last?: { rating: number } }>;

export const chess: Extractor = {
  id: "chess",
  name: "Chess.com",
  category: "gaming",
  icon: "siChessdotcom",
  pattern: /^[a-z0-9_-]{3,25}$/i,
  async run(u, { signal }) {
    const base = `https://api.chess.com/pub/player/${encodeURIComponent(u.toLowerCase())}`;
    const headers = { "User-Agent": "who-am-i-online/1.0" };
    const r = await getJson<C>(base, { signal, headers });
    const d = r?.status === 200 ? r.data : null;
    if (!d?.username) return null;
    const s = await getJson<Stats>(`${base}/stats`, { signal, headers });
    const rating = (k: string) => s?.data?.[k]?.last?.rating;
    return {
      site: "chess",
      platform: "Chess.com",
      category: "gaming",
      icon: "siChessdotcom",
      url: d.url,
      username: d.username,
      name: d.name,
      avatar: d.avatar,
      location: d.location ?? d.country?.split("/").pop(),
      followers: d.followers,
      joined: iso(d.joined),
      lastActive: iso(d.last_online),
      verified: d.verified,
      fields: [
        ...field("Title", d.title),
        ...field("Membership", d.status),
        ...field("League", d.league),
        ...field("Rapid", rating("chess_rapid")),
        ...field("Blitz", rating("chess_blitz")),
        ...field("Bullet", rating("chess_bullet")),
        ...field("Twitch", d.twitch_url, d.twitch_url),
      ],
    };
  },
};
