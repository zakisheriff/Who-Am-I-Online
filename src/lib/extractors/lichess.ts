import { getJson } from "../http";
import { field, iso, type Extractor } from "../checks";

type L = {
  username: string;
  url: string;
  disabled?: boolean;
  createdAt: number;
  seenAt?: number;
  title?: string;
  profile?: { bio?: string; realName?: string; location?: string; flag?: string; links?: string };
  perfs?: Record<string, { rating: number; games: number }>;
  count?: { all: number };
  playTime?: { total: number };
};

export const lichess: Extractor = {
  id: "lichess",
  name: "Lichess",
  category: "gaming",
  icon: "siLichess",
  pattern: /^[a-z0-9_-]{2,30}$/i,
  async run(u, { signal }) {
    const r = await getJson<L>(`https://lichess.org/api/user/${encodeURIComponent(u)}`, { signal });
    const d = r?.status === 200 ? r.data : null;
    if (!d?.username || d.disabled) return null;
    const p = d.perfs ?? {};
    return {
      site: "lichess",
      platform: "Lichess",
      category: "gaming",
      icon: "siLichess",
      url: d.url,
      username: d.username,
      name: d.profile?.realName,
      bio: d.profile?.bio,
      location: d.profile?.location ?? d.profile?.flag,
      posts: d.count?.all,
      joined: iso(d.createdAt, "ms"),
      lastActive: iso(d.seenAt, "ms"),
      fields: [
        ...field("Title", d.title),
        ...field("Games", d.count?.all),
        ...field("Blitz", p.blitz?.games ? p.blitz.rating : undefined),
        ...field("Rapid", p.rapid?.games ? p.rapid.rating : undefined),
        ...field("Bullet", p.bullet?.games ? p.bullet.rating : undefined),
        ...field("Play time", d.playTime ? `${Math.round(d.playTime.total / 3600)}h` : undefined),
        ...field("Links", d.profile?.links),
      ],
    };
  },
};
