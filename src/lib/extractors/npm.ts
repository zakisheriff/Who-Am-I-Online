import { getJson } from "../http";
import { field, iso, type Extractor } from "../checks";

type S = {
  total: number;
  objects: { package: { name: string; date: string; publisher?: { username: string; email?: string } } }[];
};

export const npm: Extractor = {
  id: "npm",
  name: "npm",
  category: "dev",
  icon: "siNpm",
  pattern: /^[a-z0-9][a-z0-9._-]{0,213}$/i,
  async run(u, { signal }) {
    const r = await getJson<S>(
      `https://registry.npmjs.org/-/v1/search?text=maintainer:${encodeURIComponent(u.toLowerCase())}&size=5`,
      { signal },
    );
    const d = r?.data;
    if (!d?.total) return null;
    const pkgs = d.objects.map((o) => o.package);
    const own = pkgs.find((p) => p.publisher?.username?.toLowerCase() === u.toLowerCase());
    const latest = pkgs.map((p) => p.date).sort().pop();
    return {
      site: "npm",
      platform: "npm",
      category: "dev",
      icon: "siNpm",
      url: `https://www.npmjs.com/~${u.toLowerCase()}`,
      username: u.toLowerCase(),
      email: own?.publisher?.email,
      posts: d.total,
      lastActive: iso(latest),
      fields: [...field("Packages", d.total), ...field("Recent", pkgs.slice(0, 3).map((p) => p.name).join(", "))],
    };
  },
};
