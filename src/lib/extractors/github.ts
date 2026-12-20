import { getJson } from "../http";
import { field, iso, type Extractor } from "../checks";

type GH = {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  location: string | null;
  email: string | null;
  blog: string | null;
  company: string | null;
  twitter_username: string | null;
  followers: number;
  following: number;
  public_repos: number;
  public_gists: number;
  hireable: boolean | null;
  created_at: string;
  updated_at: string;
};

export const github: Extractor = {
  id: "github",
  name: "GitHub",
  category: "dev",
  icon: "siGithub",
  pattern: /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i,
  async run(u, { signal }) {
    const token = process.env.GITHUB_TOKEN;
    const r = await getJson<GH>(`https://api.github.com/users/${encodeURIComponent(u)}`, {
      signal,
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (!r || r.status !== 200 || !r.data?.login) return null;
    const d = r.data;
    return {
      site: "github",
      platform: "GitHub",
      category: "dev",
      icon: "siGithub",
      url: d.html_url,
      username: d.login,
      name: d.name ?? undefined,
      avatar: d.avatar_url,
      bio: d.bio ?? undefined,
      location: d.location ?? undefined,
      email: d.email ?? undefined,
      website: d.blog || undefined,
      followers: d.followers,
      following: d.following,
      posts: d.public_repos,
      joined: iso(d.created_at),
      lastActive: iso(d.updated_at),
      fields: [
        ...field("Company", d.company),
        ...field("Repositories", d.public_repos),
        ...field("Gists", d.public_gists),
        ...field("X", d.twitter_username && `@${d.twitter_username}`, d.twitter_username ? `https://x.com/${d.twitter_username}` : undefined),
        ...(d.hireable ? field("Hireable", "Yes") : []),
      ],
    };
  },
};
