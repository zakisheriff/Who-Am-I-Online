import { getJson } from "../http";
import type { Extractor } from "../checks";

type O = { author_name?: string; author_url?: string; title?: string; thumbnail_url?: string };

/** TikTok's public oEmbed endpoint: profile URLs return the creator's name, unknown ones an error. */
export const tiktok: Extractor = {
  id: "tiktok",
  name: "TikTok",
  category: "video",
  icon: "siTiktok",
  pattern: /^[a-z0-9_.]{2,24}$/i,
  async run(u, { signal }) {
    const profile = `https://www.tiktok.com/@${u}`;
    const r = await getJson<O>(`https://www.tiktok.com/oembed?url=${encodeURIComponent(profile)}`, { signal });
    const d = r?.status === 200 ? r.data : undefined;
    if (!d?.author_url || !d.author_url.toLowerCase().endsWith(`/@${u.toLowerCase()}`)) return null;
    return {
      site: "tiktok",
      platform: "TikTok",
      category: "video",
      icon: "siTiktok",
      url: d.author_url,
      username: u,
      name: d.author_name,
      avatar: d.thumbnail_url,
    };
  },
};
