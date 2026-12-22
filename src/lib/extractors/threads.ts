import type { Extractor } from "../checks";
import { get, markBlocked } from "../http";
import { decode, parseMeta } from "../meta";

const DISCORD_UA = "Mozilla/5.0 (compatible; Discordbot/2.0; +https://discordapp.com)";

export const threads: Extractor = {
  id: "threads",
  name: "Threads",
  category: "social",
  icon: "siThreads",
  pattern: /^[a-z0-9._]{1,30}$/i,
  async run(u, { signal }) {
    const url = `https://www.threads.com/@${encodeURIComponent(u)}`;
    const r = await get(url, { signal, headers: { "User-Agent": DISCORD_UA }, timeout: 9000 });
    if (!r || r.status !== 200) {
      // A timeout or refusal is not a "no": only a 404 is.
      if (r?.status !== 404) markBlocked();
      return null;
    }
    if (r.text.includes('rel="canonical" href="https://www.threads.com/login"') || r.url.includes("/login")) {
      markBlocked();
      return null;
    }

    const m = parseMeta(r.text);
    const title = m.title ?? "";
    if (!title || /threads\s*[•·-]\s*log in/i.test(title) || title.toLowerCase() === "threads") {
      markBlocked();
      return null;
    }
    if (!title.toLowerCase().includes(`@${u.toLowerCase()}`)) {
      if (!/not found/i.test(title)) markBlocked();
      return null;
    }

    const nameMatch = title.match(/^(.+?)\s*\(@[^)]+\)/);
    const name = nameMatch ? decode(nameMatch[1]) : undefined;

    return {
      site: "threads",
      platform: "Threads",
      category: "social",
      icon: "siThreads",
      url,
      username: u,
      name,
      avatar: m.image,
      bio: m.description ? decode(m.description) : undefined,
    };
  },
};
