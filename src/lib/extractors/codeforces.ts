import { getJson } from "../http";
import { field, iso, type Extractor } from "../checks";

type CF = {
  status: string;
  result?: {
    handle: string;
    firstName?: string;
    lastName?: string;
    country?: string;
    city?: string;
    organization?: string;
    rating?: number;
    maxRating?: number;
    rank?: string;
    maxRank?: string;
    friendOfCount?: number;
    titlePhoto?: string;
    registrationTimeSeconds: number;
    lastOnlineTimeSeconds: number;
    contribution?: number;
  }[];
};

export const codeforces: Extractor = {
  id: "codeforces",
  name: "Codeforces",
  category: "dev",
  icon: "siCodeforces",
  pattern: /^[a-z0-9_.-]{3,24}$/i,
  async run(u, { signal }) {
    const r = await getJson<CF>(`https://codeforces.com/api/user.info?handles=${encodeURIComponent(u)}`, { signal });
    const d = r?.data?.status === "OK" ? r.data.result?.[0] : null;
    if (!d) return null;
    const name = [d.firstName, d.lastName].filter(Boolean).join(" ");
    return {
      site: "codeforces",
      platform: "Codeforces",
      category: "dev",
      icon: "siCodeforces",
      url: `https://codeforces.com/profile/${d.handle}`,
      username: d.handle,
      name: name || undefined,
      avatar: d.titlePhoto?.includes("no-title") ? undefined : d.titlePhoto,
      location: [d.city, d.country].filter(Boolean).join(", ") || undefined,
      followers: d.friendOfCount,
      joined: iso(d.registrationTimeSeconds),
      lastActive: iso(d.lastOnlineTimeSeconds),
      fields: [
        ...field("Rank", d.rank),
        ...field("Rating", d.rating),
        ...field("Max rating", d.maxRating),
        ...field("Organization", d.organization),
        ...field("Contribution", d.contribution),
      ],
    };
  },
};
