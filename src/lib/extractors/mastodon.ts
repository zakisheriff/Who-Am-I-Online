import { getJson } from "../http";
import { field, iso, str, type Extractor } from "../checks";

type M = {
  username: string;
  acct: string;
  display_name: string;
  note: string;
  url: string;
  avatar: string;
  header: string;
  followers_count: number;
  following_count: number;
  statuses_count: number;
  created_at: string;
  last_status_at?: string | null;
  bot?: boolean;
  fields?: { name: string; value: string }[];
};

const INSTANCES = ["mastodon.social", "mstdn.social", "infosec.exchange"];

export const mastodon: Extractor = {
  id: "mastodon",
  name: "Mastodon",
  category: "social",
  icon: "siMastodon",
  pattern: /^[a-z0-9_]{1,30}$/i,
  async run(u, { signal }) {
    for (const host of INSTANCES) {
      const r = await getJson<M>(`https://${host}/api/v1/accounts/lookup?acct=${encodeURIComponent(u)}`, { signal });
      const d = r?.status === 200 ? r.data : null;
      if (!d?.username) continue;
      return {
        site: "mastodon",
        platform: `Mastodon · ${host}`,
        category: "social",
        icon: "siMastodon",
        url: d.url,
        username: `${d.username}@${host}`,
        name: d.display_name || undefined,
        bio: str(d.note),
        avatar: d.avatar?.includes("missing") ? undefined : d.avatar,
        banner: d.header?.includes("missing") ? undefined : d.header,
        followers: d.followers_count,
        following: d.following_count,
        posts: d.statuses_count,
        joined: iso(d.created_at),
        lastActive: iso(d.last_status_at ?? undefined),
        fields: [...(d.bot ? field("Account", "Bot") : []), ...(d.fields ?? []).flatMap((f) => field(f.name, f.value))],
      };
    }
    return null;
  },
};
