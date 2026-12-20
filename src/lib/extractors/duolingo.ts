import { getJson } from "../http";
import { field, iso, type Extractor } from "../checks";

type D = {
  users?: {
    username: string;
    name?: string;
    bio?: string;
    picture?: string;
    creationDate?: number;
    streak?: number;
    totalXp?: number;
    hasPlus?: boolean;
    courses?: { title: string; xp: number }[];
  }[];
};

export const duolingo: Extractor = {
  id: "duolingo",
  name: "Duolingo",
  category: "other",
  icon: "siDuolingo",
  pattern: /^[a-z0-9_.-]{2,30}$/i,
  async run(u, { signal }) {
    const r = await getJson<D>(`https://www.duolingo.com/2017-06-30/users?username=${encodeURIComponent(u)}`, { signal });
    const d = r?.data?.users?.[0];
    if (!d || d.username.toLowerCase() !== u.toLowerCase()) return null;
    const pic = d.picture && !d.picture.includes("defaults") ? `https:${d.picture.replace(/^https?:/, "")}/xlarge` : undefined;
    const courses = (d.courses ?? []).sort((a, b) => b.xp - a.xp);
    return {
      site: "duolingo",
      platform: "Duolingo",
      category: "other",
      icon: "siDuolingo",
      url: `https://www.duolingo.com/profile/${d.username}`,
      username: d.username,
      name: d.name || undefined,
      bio: d.bio || undefined,
      avatar: pic,
      joined: iso(d.creationDate),
      fields: [
        ...field("Streak", d.streak ? `${d.streak} days` : undefined),
        ...field("Total XP", d.totalXp),
        ...field("Learning", courses.map((c) => c.title).slice(0, 5).join(", ")),
        ...(d.hasPlus ? field("Plan", "Super") : []),
      ],
    };
  },
};
