import { getJson } from "../http";
import type { Extractor } from "../checks";

type GL = { id: number; username: string; name: string; avatar_url: string; web_url: string; state: string; public_email?: string };

export const gitlab: Extractor = {
  id: "gitlab",
  name: "GitLab",
  category: "dev",
  icon: "siGitlab",
  pattern: /^[a-z0-9_.-]{2,255}$/i,
  async run(u, { signal }) {
    const r = await getJson<GL[]>(`https://gitlab.com/api/v4/users?username=${encodeURIComponent(u)}`, { signal });
    const d = r?.data?.[0];
    if (!d || d.state === "blocked") return null;
    return {
      site: "gitlab",
      platform: "GitLab",
      category: "dev",
      icon: "siGitlab",
      url: d.web_url,
      username: d.username,
      name: d.name,
      avatar: d.avatar_url?.includes("identicon") ? undefined : d.avatar_url,
      email: d.public_email || undefined,
    };
  },
};
