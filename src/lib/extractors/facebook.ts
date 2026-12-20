import type { Extractor } from "../checks";
import { get, markBlocked } from "../http";
import { decode, parseMeta } from "../meta";

const FB_UA = "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)";

export const facebook: Extractor = {
  id: "facebook",
  name: "Facebook",
  category: "social",
  icon: "siFacebook",
  pattern: /^[a-z0-9.]{3,50}$/i,
  async run(u, { signal }) {
    const url = `https://www.facebook.com/${encodeURIComponent(u)}/`;
    const r = await get(url, { signal, headers: { "User-Agent": FB_UA }, timeout: 9000 });
    if (!r || r.status !== 200) return null;

    const m = parseMeta(r.text);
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
