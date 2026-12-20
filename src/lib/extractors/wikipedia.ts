import { getJson } from "../http";
import { field, iso, type Extractor } from "../checks";

type W = { query?: { users?: { name: string; missing?: string; invalid?: string; editcount?: number; registration?: string; groups?: string[] }[] } };

export const wikipedia: Extractor = {
  id: "wikipedia",
  name: "Wikipedia",
  category: "writing",
  icon: "siWikipedia",
  pattern: /^[^#<>[\]|{}/]{1,85}$/,
  async run(u, { signal }) {
    const r = await getJson<W>(
      `https://en.wikipedia.org/w/api.php?action=query&list=users&ususers=${encodeURIComponent(u)}&usprop=editcount|registration|groups&format=json&origin=*`,
      { signal },
    );
    const d = r?.data?.query?.users?.[0];
    if (!d || "missing" in d || "invalid" in d) return null;
    const groups = (d.groups ?? []).filter((g) => g !== "*" && g !== "user" && g !== "autoconfirmed");
    return {
      site: "wikipedia",
      platform: "Wikipedia",
      category: "writing",
      icon: "siWikipedia",
      url: `https://en.wikipedia.org/wiki/User:${encodeURIComponent(d.name.replace(/ /g, "_"))}`,
      username: d.name,
      posts: d.editcount,
      joined: iso(d.registration),
      fields: [...field("Edits", d.editcount), ...field("Groups", groups.join(", "))],
    };
  },
};
