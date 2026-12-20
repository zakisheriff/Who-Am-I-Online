import { get } from "../http";
import { field, type Extractor } from "../checks";

/** Fragment lists every Telegram username that is taken; unknown names bounce to its search page. */
export const fragment: Extractor = {
  id: "fragment",
  name: "Fragment (Telegram)",
  category: "social",
  icon: "siTelegram",
  pattern: /^[a-z][a-z0-9_]{3,31}$/i,
  async run(u, { signal }) {
    const url = `https://fragment.com/username/${u.toLowerCase()}`;
    const r = await get(url, { signal });
    if (!r || r.status !== 200 || r.url.includes("?query=")) return null;
    const status = r.text.match(/class="tm-section-header-status[^"]*"[^>]*>([^<]+)</)?.[1]?.trim();
    if (!r.text.includes(`@${u.toLowerCase()}`) && !r.text.toLowerCase().includes(`@${u.toLowerCase()}`)) return null;
    return {
      site: "fragment",
      platform: "Fragment (Telegram)",
      category: "social",
      icon: "siTelegram",
      url,
      username: u.toLowerCase(),
      fields: [...field("Telegram username", `@${u.toLowerCase()}`, `https://t.me/${u.toLowerCase()}`), ...field("Status", status)],
    };
  },
};
