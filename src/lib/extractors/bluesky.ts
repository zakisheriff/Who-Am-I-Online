import { getJson } from "../http";
import { iso, type Extractor } from "../checks";

type BS = {
  handle: string;
  displayName?: string;
  description?: string;
  avatar?: string;
  banner?: string;
  followersCount?: number;
  followsCount?: number;
  postsCount?: number;
  createdAt?: string;
};

export const bluesky: Extractor = {
  id: "bluesky",
  name: "Bluesky",
  category: "social",
  icon: "siBluesky",
  pattern: /^[a-z0-9-]{3,18}$/i,
  async run(u, { signal }) {
    const actor = `${u.toLowerCase()}.bsky.social`;
    const r = await getJson<BS>(`https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor=${actor}`, { signal });
    const d = r?.status === 200 ? r.data : null;
    if (!d?.handle) return null;
    return {
      site: "bluesky",
      platform: "Bluesky",
      category: "social",
      icon: "siBluesky",
      url: `https://bsky.app/profile/${d.handle}`,
      username: d.handle,
      name: d.displayName || undefined,
      bio: d.description || undefined,
      avatar: d.avatar,
      banner: d.banner,
      followers: d.followersCount,
      following: d.followsCount,
      posts: d.postsCount,
      joined: iso(d.createdAt),
    };
  },
};
