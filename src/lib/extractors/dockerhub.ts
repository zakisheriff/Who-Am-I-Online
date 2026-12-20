import { getJson } from "../http";
import { iso, type Extractor } from "../checks";

type DH = {
  username?: string;
  orgname?: string;
  full_name?: string;
  location?: string;
  company?: string;
  profile_url?: string;
  date_joined?: string;
  gravatar_url?: string;
};

export const dockerhub: Extractor = {
  id: "dockerhub",
  name: "Docker Hub",
  category: "dev",
  icon: "siDocker",
  pattern: /^[a-z0-9]{4,30}$/i,
  async run(u, { signal }) {
    const r = await getJson<DH>(`https://hub.docker.com/v2/users/${encodeURIComponent(u.toLowerCase())}/`, { signal });
    const d = r?.status === 200 ? r.data : null;
    const handle = d?.username ?? d?.orgname;
    if (!d || !handle) return null;
    const repos = await getJson<{ count: number }>(`https://hub.docker.com/v2/repositories/${handle}/?page_size=1`, { signal });
    return {
      site: "dockerhub",
      platform: "Docker Hub",
      category: "dev",
      icon: "siDocker",
      url: `https://hub.docker.com/u/${handle}`,
      username: handle,
      name: d.full_name || undefined,
      location: d.location || undefined,
      website: d.profile_url || undefined,
      avatar: d.gravatar_url || undefined,
      posts: repos?.data?.count,
      joined: iso(d.date_joined),
      fields: d.company ? [{ label: "Company", value: d.company }] : [],
    };
  },
};
