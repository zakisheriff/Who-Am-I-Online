import { getJson } from "../http";
import { iso, str, type Extractor } from "../checks";

type Lookup = { data?: { id: number; name: string; displayName: string; hasVerifiedBadge: boolean }[] };
type User = { created: string; description?: string; isBanned: boolean };

export const roblox: Extractor = {
  id: "roblox",
  name: "Roblox",
  category: "gaming",
  icon: "siRoblox",
  pattern: /^[a-z0-9_]{3,20}$/i,
  async run(u, { signal }) {
    const r = await getJson<Lookup>("https://users.roblox.com/v1/usernames/users", {
      signal,
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ usernames: [u], excludeBannedUsers: true }),
    });
    const hit = r?.data?.data?.[0];
    if (!hit) return null;
    const id = hit.id;
    const [user, followers, following, thumb] = await Promise.all([
      getJson<User>(`https://users.roblox.com/v1/users/${id}`, { signal }),
      getJson<{ count: number }>(`https://friends.roblox.com/v1/users/${id}/followers/count`, { signal }),
      getJson<{ count: number }>(`https://friends.roblox.com/v1/users/${id}/followings/count`, { signal }),
      getJson<{ data?: { imageUrl?: string }[] }>(
        `https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds=${id}&size=150x150&format=Png`,
        { signal },
      ),
    ]);
    return {
      site: "roblox",
      platform: "Roblox",
      category: "gaming",
      icon: "siRoblox",
      url: `https://www.roblox.com/users/${id}/profile`,
      username: hit.name,
      name: hit.displayName,
      verified: hit.hasVerifiedBadge,
      bio: str(user?.data?.description),
      avatar: thumb?.data?.data?.[0]?.imageUrl,
      followers: followers?.data?.count,
      following: following?.data?.count,
      joined: iso(user?.data?.created),
      fields: [{ label: "User ID", value: String(id) }],
    };
  },
};
