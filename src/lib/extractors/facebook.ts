import type { Extractor } from "../checks";
import { get, markBlocked } from "../http";
import { decode, parseMeta } from "../meta";

const UAS = [
  "Mozilla/5.0 (compatible; Discordbot/2.0; +https://discordapp.com)",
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
    let r = await get(url, { signal, headers: { "User-Agent": UAS[0] }, timeout: 9000 });
    let m = r && r.status === 200 ? parseMeta(r.text) : {};
    if (!m.title || /^(facebook|error|log in)/i.test(m.title.trim())) {
      r = await get(url, { signal, headers: { "User-Agent": UAS[1] }, timeout: 9000 });
      m = r && r.status === 200 ? parseMeta(r.text) : {};
    }
    if (!r || r.status !== 200) return null;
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
