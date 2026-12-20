import { getJson } from "../http";
import type { Extractor } from "../checks";

/**
 * X's public oEmbed endpoint (publish.x.com). It answers for existing
 * accounts with the handle in its real capitalisation, and 404s otherwise.
 */
export const x: Extractor = {
  id: "x",
  name: "X (Twitter)",
  category: "social",
  icon: "siX",
  pattern: /^[a-z0-9_]{1,15}$/i,
  async run(u, { signal }) {
    const r = await getJson<{ url?: string; provider_name?: string }>(
      `https://publish.x.com/oembed?omit_script=1&url=${encodeURIComponent(`https://x.com/${u}`)}`,
      { signal },
    );
    const url = r?.status === 200 ? r.data?.url : undefined;
    const handle = url?.match(/^https:\/\/(?:x|twitter)\.com\/([A-Za-z0-9_]{1,15})\/?$/)?.[1];
    if (!handle || handle.toLowerCase() !== u.toLowerCase()) return null;
    return { site: "x", platform: "X (Twitter)", category: "social", icon: "siX", url: `https://x.com/${handle}`, username: handle };
  },
};
