import { getJson } from "../http";
import { field, type Extractor } from "../checks";

type CW = {
  username: string;
  name?: string;
  honor: number;
  clan?: string;
  leaderboardPosition?: number;
  ranks?: { overall?: { name: string } };
  codeChallenges?: { totalAuthored: number; totalCompleted: number };
};

export const codewars: Extractor = {
  id: "codewars",
  name: "Codewars",
  category: "dev",
  icon: "siCodewars",
  pattern: /^[a-z0-9_-]{2,40}$/i,
  async run(u, { signal }) {
    const r = await getJson<CW>(`https://www.codewars.com/api/v1/users/${encodeURIComponent(u)}`, { signal });
    const d = r?.status === 200 ? r.data : null;
    if (!d?.username) return null;
    return {
      site: "codewars",
      platform: "Codewars",
      category: "dev",
      icon: "siCodewars",
      url: `https://www.codewars.com/users/${d.username}`,
      username: d.username,
      name: d.name || undefined,
      posts: d.codeChallenges?.totalCompleted,
      fields: [
        ...field("Rank", d.ranks?.overall?.name),
        ...field("Honor", d.honor),
        ...field("Leaderboard", d.leaderboardPosition ? `#${d.leaderboardPosition}` : undefined),
        ...field("Clan", d.clan && d.clan !== "None" ? d.clan : undefined),
        ...field("Kata completed", d.codeChallenges?.totalCompleted),
      ],
    };
  },
};
