import type { Extractor } from "../checks";
import { get, markBlocked } from "../http";
import { decode, parseMeta } from "../meta";

const UAS = [
  "Mozilla/5.0 (compatible; Discordbot/2.0; +https://discordapp.com)",
  "Slackbot-LinkExpanding 1.0 (+https://api.slack.com/robots)",
  "Twitterbot/1.0",
  "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)",
];

export const facebook: Extractor = {
  id: "facebook",
  name: "Facebook",
  category: "social",
  icon: "siFacebook",
  pattern: /^[a-z0-9.]{3,50}$/i,
  async run(u, { signal }) {
    const url = `https://www.facebook.com/${encodeURIComponent(u)}/`;
    const offset = Math.floor(Math.random() * UAS.length);
    let r = null;
    let m: ReturnType<typeof parseMeta> = {};
    for (let k = 0; k < UAS.length; k++) {
      if (signal.aborted) break;
      const ua = UAS[(offset + k) % UAS.length];
      r = await get(url, { signal, headers: { "User-Agent": ua }, timeout: 5500, retry: false });
      if (!r || r.status !== 200) continue;
      m = parseMeta(r.text);
      const t = m.title?.trim() ?? "";
      if (t && !/^(facebook|error|log in)/i.test(t) && !r.url.includes("/login")) break;
    }
    if (!r || r.status !== 200) {
      if (r && r.status !== 404) markBlocked();
      return null;
    }
    const title = m.title?.trim() ?? "";
    if (!title || /^(facebook|error|log in)/i.test(title) || r.url.includes("/login")) {
      markBlocked();
      return null;
    }
    if (/page not found/i.test(title)) return null;
    if (!m.image && !m.description) return null;

    let bio: string | undefined;
    if (m.description) {
      const cleaned = decode(m.description);
      if (cleaned && !/log in or sign up to view/i.test(cleaned)) bio = cleaned;
    }

    return {
      site: "facebook",
      platform: "Facebook",
      category: "social",
      icon: "siFacebook",
      url,
      username: u,
      name: decode(title),
      avatar: m.image,
      bio,
    };
  },
};
