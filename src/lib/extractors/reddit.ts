import { getJson } from "../http";
import { field, iso, type Extractor } from "../checks";

type R = {
  data?: {
    name: string;
    created_utc: number;
    link_karma: number;
    comment_karma: number;
    total_karma?: number;
    icon_img?: string;
    snoovatar_img?: string;
    is_suspended?: boolean;
    verified?: boolean;
    is_gold?: boolean;
    is_mod?: boolean;
    subreddit?: { title?: string; public_description?: string; banner_img?: string; subscribers?: number };
  };
};

const clean = (s?: string) => (s ? s.split("?")[0].replace(/&amp;/g, "&") : undefined);

export const reddit: Extractor = {
  id: "reddit",
  name: "Reddit",
  category: "community",
  icon: "siReddit",
  pattern: /^[a-z0-9_-]{3,20}$/i,
  async run(u, { signal }) {
    const r = await getJson<R>(`https://www.reddit.com/user/${encodeURIComponent(u)}/about.json`, {
      signal,
      headers: { "User-Agent": "web:who-am-i-online:1.0" },
    });
    const d = r?.status === 200 ? r.data?.data : null;
    if (!d?.name || d.is_suspended) return null;
    const avatar = clean(d.snoovatar_img) || clean(d.icon_img);
    return {
      site: "reddit",
      platform: "Reddit",
      category: "community",
      icon: "siReddit",
      url: `https://www.reddit.com/user/${d.name}`,
      username: d.name,
      name: d.subreddit?.title || undefined,
      bio: d.subreddit?.public_description || undefined,
      avatar: avatar?.includes("avatar_default") ? undefined : avatar,
      banner: clean(d.subreddit?.banner_img) || undefined,
      followers: d.subreddit?.subscribers,
      verified: d.verified,
      joined: iso(d.created_utc),
      fields: [
        ...field("Karma", d.total_karma ?? d.link_karma + d.comment_karma),
        ...field("Post karma", d.link_karma),
        ...field("Comment karma", d.comment_karma),
        ...(d.is_gold ? field("Premium", "Yes") : []),
        ...(d.is_mod ? field("Moderator", "Yes") : []),
      ],
    };
  },
};
