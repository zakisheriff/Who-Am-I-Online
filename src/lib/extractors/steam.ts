import { get } from "../http";
import { decode } from "../meta";
import { field, iso, type Extractor } from "../checks";

const tag = (xml: string, name: string) => {
  const m = xml.match(new RegExp(`<${name}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${name}>`));
  return m ? decode(m[1]) || undefined : undefined;
};

export const steam: Extractor = {
  id: "steam",
  name: "Steam",
  category: "gaming",
  icon: "siSteam",
  pattern: /^[a-z0-9_-]{2,32}$/i,
  async run(u, { signal }) {
    const r = await get(`https://steamcommunity.com/id/${encodeURIComponent(u)}/?xml=1`, { signal });
    if (!r || r.status !== 200 || !r.text.includes("<steamID64>")) return null;
    const x = r.text;
    const since = tag(x, "memberSince");
    return {
      site: "steam",
      platform: "Steam",
      category: "gaming",
      icon: "siSteam",
      url: `https://steamcommunity.com/id/${u}`,
      username: u,
      name: tag(x, "steamID"),
      avatar: tag(x, "avatarFull"),
      bio: tag(x, "summary")?.replace(/<[^>]+>/g, " "),
      location: tag(x, "location"),
      joined: since ? iso(since) : undefined,
      fields: [
        ...field("Real name", tag(x, "realname")),
        ...field("Status", tag(x, "stateMessage")),
        ...field("Privacy", tag(x, "privacyState")),
        ...field("SteamID64", tag(x, "steamID64")),
        ...(tag(x, "vacBanned") === "1" ? field("VAC", "Banned") : []),
      ],
    };
  },
};
