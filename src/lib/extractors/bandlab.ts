import type { Extractor } from "../checks";
import { getJson } from "../http";

type BandLabUser = {
  name?: string;
  username?: string;
  about?: string | null;
  createdOn?: string;
  picture?: { url?: string; isDefault?: boolean };
  backgroundPicture?: { url?: string; isDefault?: boolean };
  counters?: { followers?: number; following?: number };
};

export const bandlab: Extractor = {
  id: "bandlab",
  name: "BandLab",
  category: "music",
  icon: "siBandlab",
  pattern: /^[a-z0-9._-]{2,40}$/i,
  async run(u, { signal }) {
    const r = await getJson<BandLabUser>(`https://www.bandlab.com/api/v1.3/users/${encodeURIComponent(u)}`, { signal });
    const d = r?.status === 200 ? r.data : undefined;
    if (!d?.username) return null;
    return {
      site: "bandlab",
      platform: "BandLab",
      category: "music",
      icon: "siBandlab",
      url: `https://www.bandlab.com/${d.username}`,
      username: d.username,
      name: d.name,
      avatar: d.picture && !d.picture.isDefault ? d.picture.url : undefined,
      banner: d.backgroundPicture && !d.backgroundPicture.isDefault ? d.backgroundPicture.url : undefined,
      bio: d.about ?? undefined,
      followers: d.counters?.followers,
      following: d.counters?.following,
      joined: d.createdOn,
    };
  },
};
