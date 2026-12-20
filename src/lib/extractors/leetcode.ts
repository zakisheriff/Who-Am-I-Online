import { getJson } from "../http";
import { field, type Extractor } from "../checks";

type LC = {
  data?: {
    matchedUser: null | {
      username: string;
      profile: {
        realName?: string;
        userAvatar?: string;
        ranking?: number;
        aboutMe?: string;
        countryName?: string;
        company?: string;
        school?: string;
        websites?: string[];
      };
      submitStatsGlobal?: { acSubmissionNum: { difficulty: string; count: number }[] };
    };
  };
};

const QUERY =
  "query($u:String!){matchedUser(username:$u){username profile{realName userAvatar ranking aboutMe countryName company school websites} submitStatsGlobal{acSubmissionNum{difficulty count}}}}";

export const leetcode: Extractor = {
  id: "leetcode",
  name: "LeetCode",
  category: "dev",
  icon: "siLeetcode",
  pattern: /^[a-z0-9_-]{3,30}$/i,
  async run(u, { signal }) {
    const r = await getJson<LC>("https://leetcode.com/graphql", {
      signal,
      method: "POST",
      headers: { "Content-Type": "application/json", Referer: "https://leetcode.com" },
      body: JSON.stringify({ query: QUERY, variables: { u } }),
    });
    const d = r?.data?.data?.matchedUser;
    if (!d) return null;
    const solved = Object.fromEntries((d.submitStatsGlobal?.acSubmissionNum ?? []).map((s) => [s.difficulty, s.count]));
    const p = d.profile;
    return {
      site: "leetcode",
      platform: "LeetCode",
      category: "dev",
      icon: "siLeetcode",
      url: `https://leetcode.com/u/${d.username}/`,
      username: d.username,
      name: p.realName || undefined,
      avatar: p.userAvatar?.includes("default_avatar") ? undefined : p.userAvatar,
      bio: p.aboutMe || undefined,
      location: p.countryName || undefined,
      website: p.websites?.[0],
      posts: solved.All,
      fields: [
        ...field("Ranking", p.ranking ? `#${p.ranking.toLocaleString("en-US")}` : undefined),
        ...field("Solved", solved.All ? `${solved.All} (E ${solved.Easy} · M ${solved.Medium} · H ${solved.Hard})` : undefined),
        ...field("Company", p.company),
        ...field("School", p.school),
      ],
    };
  },
};
