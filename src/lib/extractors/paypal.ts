import { get } from "../http";
import { parseMeta } from "../meta";
import type { Extractor } from "../checks";

/** PayPal.Me pages: a real link reads "Pay <name> using PayPal.Me"; a free one invites you to claim it. */
export const paypal: Extractor = {
  id: "paypal",
  name: "PayPal.Me",
  category: "finance",
  icon: "siPaypal",
  pattern: /^[a-z0-9]{1,20}$/i,
  async run(u, { signal }) {
    const url = `https://www.paypal.com/paypalme/${u}`;
    const r = await get(url, { signal, maxBytes: 300_000 });
    if (!r || r.status !== 200) return null;
    const m = parseMeta(r.text);
    const name = m.title?.match(/^Pay (.+) using PayPal\.Me$/)?.[1]?.trim() ?? r.text.match(/property="og:title" content="Pay ([^"]+) using PayPal\.Me"/)?.[1]?.trim();
    if (!name) return null;
    return { site: "paypal", platform: "PayPal.Me", category: "finance", icon: "siPaypal", url, username: u, name, avatar: m.image };
  },
};
