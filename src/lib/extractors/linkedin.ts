import type { Extractor } from "../checks";
import { get, markBlocked } from "../http";
import { decode, parseMeta } from "../meta";

const UAS = [
  "Mozilla/5.0 (compatible; Discordbot/2.0; +https://discordapp.com)",
  "Slackbot-LinkExpanding 1.0 (+https://api.slack.com/robots)",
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

export const linkedin: Extractor = {
  id: "linkedin",
  name: "LinkedIn",
  category: "professional",
  icon: "siLinkedin",
  pattern: /^[a-z0-9-]{3,100}$/i,
  async run(u, { signal }) {
    const url = `https://www.linkedin.com/in/${encodeURIComponent(u)}`;
    let r = await get(url, { signal, headers: { "User-Agent": UAS[0] }, timeout: 9000 });
    if (!r || r.status === 999 || r.status === 429) {
      r = await get(url, { signal, headers: { "User-Agent": UAS[1] }, timeout: 9000 });
    }
    if (!r) return null;
    if (r.status === 404) return null;
    if (r.status !== 200 || r.url.includes("/authwall") || r.url.includes("/login")) {
      markBlocked();
      return null;
    }

    const m = parseMeta(r.text);
    const rawTitle = m.title?.replace(/\s*\|\s*LinkedIn$/i, "").trim();
    if (!rawTitle || /sign in|log in|join linkedin/i.test(rawTitle)) {
      markBlocked();
      return null;
    }

    const name = decode(rawTitle.split(/\s+-\s+/)[0] ?? rawTitle);
    const bannerPath = r.text.match(/(https:\/\/media\.licdn\.com\/dms\/image\/[^"'\s]+profile-displaybackgroundimage[^"'\s]+)/i)?.[1];
    const banner = bannerPath ? decode(bannerPath) : undefined;
    const avatar = m.image ? decode(m.image) : undefined;
    const followers = parseCount(r.text.match(/([\d.,]+\s*[KMB]?)\s+followers?/i)?.[1]);
    const location = r.text.match(/"addressLocality":"([^"]+)"/)?.[1];
    const bio = m.description ? decode(m.description) : undefined;

    return {
      site: "linkedin",
      platform: "LinkedIn",
      category: "professional",
      icon: "siLinkedin",
      url,
      username: u,
      name,
      avatar,
      banner,
      bio,
      location: location ? decode(location) : undefined,
      followers,
    };
  },
};
