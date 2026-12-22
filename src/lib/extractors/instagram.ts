import type { Extractor } from "../checks";
import { get, markBlocked } from "../http";
import { decode, parseMeta } from "../meta";

const UAS = [
  "Mozilla/5.0 (compatible; Discordbot/2.0; +https://discordapp.com)",
  "Slackbot-LinkExpanding 1.0 (+https://api.slack.com/robots)",
  "Twitterbot/1.0",
  "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)",
];

function parseCount(raw: string | undefined): number | undefined {
  if (!raw) return undefined;
  const m = raw.trim().match(/^([\d.,]+)\s*([KMB])?$/i);
  if (!m) return undefined;
  const n = parseFloat(m[1].replace(/,/g, ""));
  if (!Number.isFinite(n)) return undefined;
  const mult = m[2]?.toUpperCase();
  return Math.round(n * (mult === "B" ? 1e9 : mult === "M" ? 1e6 : mult === "K" ? 1e3 : 1));
}

export const instagram: Extractor = {
  id: "instagram",
  name: "Instagram",
  category: "social",
  icon: "siInstagram",
  pattern: /^[a-z0-9._]{1,30}$/i,
  async run(u, { signal }) {
    const url = `https://www.instagram.com/${encodeURIComponent(u)}/`;
    const offset = Math.floor(Math.random() * UAS.length);
    let r = null;
    let m: ReturnType<typeof parseMeta> = {};
    for (let k = 0; k < UAS.length; k++) {
      if (signal.aborted) break;
      const ua = UAS[(offset + k) % UAS.length];
      r = await get(url, { signal, headers: { "User-Agent": ua }, timeout: 5500, retry: false });
      if (!r || r.status !== 200) continue;
      m = parseMeta(r.text);
      const t = m.title ?? "";
      if (t && t.toLowerCase() !== "instagram" && !/login/i.test(t) && !r.url.includes("/accounts/login")) break;
    }
    if (!r || r.status !== 200) {
      if (r?.status !== 404) markBlocked();
      return null;
    }
    const title = m.title ?? "";
    if (!title || title.toLowerCase() === "instagram" || /login/i.test(title) || r.url.includes("/accounts/login")) {
      markBlocked();
      return null;
    }
    if (/page not found/i.test(title)) return null;
    if (!title.toLowerCase().includes(`@${u.toLowerCase()}`) && !r.text.includes(`instagram.com/${u}/`)) {
      markBlocked();
      return null;
    }

    const nameMatch = title.match(/^(.+?)\s*\(@[^)]+\)/);
    const name = nameMatch ? decode(nameMatch[1]) : undefined;

    let followers: number | undefined;
    let following: number | undefined;
    let posts: number | undefined;
    let bio: string | undefined;

    if (m.description) {
      const stats = m.description.match(/([\d.,]+[KMB]?)\s+Followers?,\s*([\d.,]+[KMB]?)\s+Following,\s*([\d.,]+[KMB]?)\s+Posts?/i);
      if (stats) {
        followers = parseCount(stats[1]);
        following = parseCount(stats[2]);
        posts = parseCount(stats[3]);
      }
      const quote = m.description.match(/on Instagram:\s*"([\s\S]*)"\s*$/);
      if (quote?.[1]) bio = decode(quote[1]);
    }

    return {
      site: "instagram",
      platform: "Instagram",
      category: "social",
      icon: "siInstagram",
      url,
      username: u,
      name,
      avatar: m.image,
      bio,
      followers,
      following,
      posts,
    };
  },
};
