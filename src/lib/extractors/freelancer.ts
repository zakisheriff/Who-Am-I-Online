import { getJson } from "../http";
import { field, iso, str, type Extractor } from "../checks";

type U = {
  username: string;
  display_name?: string;
  public_name?: string;
  avatar_large_cdn?: string;
  registration_date?: number;
  tagline?: string | null;
  profile_description?: string | null;
  role?: string;
  closed?: boolean;
  location?: { city?: string; country?: { name?: string } };
};

/** Freelancer's public users API (usernames are case-insensitive there). */
export const freelancer: Extractor = {
  id: "freelancer",
  name: "Freelancer",
  category: "professional",
  icon: "siFreelancer",
  pattern: /^[a-z0-9_.-]{2,40}$/i,
  async run(u, { signal }) {
    const q = new URLSearchParams({ "usernames[]": u, avatar: "true", location_details: "true", profile_description: "true" });
    const r = await getJson<{ result?: { users?: Record<string, U> } }>(`https://www.freelancer.com/api/users/0.1/users?${q}`, { signal });
    const user = Object.values(r?.data?.result?.users ?? {})[0];
    if (!user || user.closed || user.username.toLowerCase() !== u.toLowerCase()) return null;
    const avatar = user.avatar_large_cdn && !/unknown\.png$/.test(user.avatar_large_cdn) ? `https:${user.avatar_large_cdn}` : undefined;
    const location = [user.location?.city, user.location?.country?.name].filter(Boolean).join(", ") || undefined;
    return {
      site: "freelancer",
      platform: "Freelancer",
      category: "professional",
      icon: "siFreelancer",
      url: `https://www.freelancer.com/u/${user.username}`,
      username: user.username,
      name: user.public_name ?? user.display_name,
      avatar,
      bio: str(user.tagline ?? undefined) ?? str(user.profile_description ?? undefined),
      location,
      joined: iso(user.registration_date),
      fields: [...field("Role", user.role)],
    };
  },
};
