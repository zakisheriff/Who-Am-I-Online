import type { Extractor } from "../checks";
import { get } from "../http";
import { decode } from "../meta";

function parseSubscribers(raw: string | undefined): number | undefined {
  if (!raw) return undefined;
  const m = raw.trim().match(/([\d.,]+)\s*([KMB])?/i);
  if (!m) return undefined;
  const n = parseFloat(m[1].replace(/,/g, ""));
  if (!Number.isFinite(n)) return undefined;
  const mult = m[2]?.toUpperCase();
  return Math.round(n * (mult === "B" ? 1e9 : mult === "M" ? 1e6 : mult === "K" ? 1e3 : 1));
}

export const youtube: Extractor = {
  id: "youtube",
  name: "YouTube",
  category: "video",
  icon: "siYoutube",
  pattern: /^[a-z0-9_.-]{2,40}$/i,
  async run(u, { signal }) {
    const url = `https://www.youtube.com/@${encodeURIComponent(u)}`;
    const r = await get(`${url}/about`, { signal, maxBytes: 1_200_000, timeout: 9000 });
    if (!r || r.status !== 200) return null;

    const titleTag = r.text.match(/<title>([\s\S]*?)<\/title>/i)?.[1];
    const metaTitle = r.text.match(/"channelMetadataRenderer":\{"title":"([^"]+)"/)?.[1] ?? titleTag?.replace(/\s*-\s*YouTube$/i, "").trim();
    const rawTitle = metaTitle ? decode(metaTitle) : undefined;
    if (!rawTitle || rawTitle.toLowerCase() === "youtube" || /404 not found/i.test(rawTitle)) return null;

    const descMatch = r.text.match(/"channelMetadataRenderer":\{[^}]*"description":"([^"]*)"/);
    const avatarMatch =
      r.text.match(/property="og:image"\s+content="([^"]+)"/i) ??
      r.text.match(/"channelMetadataRenderer":\{[\s\S]{0,600}?"avatar":\{"thumbnails":\[\{"url":"([^"]+)"/);
    const bannerMatch =
      r.text.match(/"banner":\{"imageBannerViewModel":\{"image":\{"sources":\[\{"url":"([^"]+)"/) ??
      r.text.match(/(https:\/\/yt3\.googleusercontent\.com\/[^"]+w\d+-fcrop64[^"]+)/);
    const joinedMatch = r.text.match(/"joinedDateText":\{"content":"Joined ([^"]+)"/);
    const subMatch = r.text.match(/"subscriberCountText":\{"content":"([\d.,]+\s*[KMB]?)\s+subscribers?"/i);

    return {
      site: "youtube",
      platform: "YouTube",
      category: "video",
      icon: "siYoutube",
      url,
      username: u,
      name: rawTitle,
      avatar: avatarMatch?.[1],
      banner: bannerMatch?.[1],
      bio: descMatch?.[1] ? decode(descMatch[1].replace(/\\n/g, " ")) : undefined,
      joined: joinedMatch?.[1],
      followers: parseSubscribers(subMatch?.[1]),
    };
  },
};
