import { getJson } from "../http";
import { field, iso, type Extractor } from "../checks";

type KB = {
  them?: ({
    basics: { username: string; ctime: number; mtime: number };
    profile?: { full_name?: string; location?: string; bio?: string };
    pictures?: { primary?: { url: string } };
    proofs_summary?: { all?: { proof_type: string; nametag: string; service_url: string }[] };
  } | null)[];
};

export const keybase: Extractor = {
  id: "keybase",
  name: "Keybase",
  category: "dev",
  icon: "siKeybase",
  pattern: /^[a-z0-9_]{2,16}$/i,
  async run(u, { signal }) {
    const r = await getJson<KB>(`https://keybase.io/_/api/1.0/user/lookup.json?usernames=${encodeURIComponent(u)}`, { signal });
    const d = r?.data?.them?.[0];
    if (!d?.basics) return null;
    const proofs = d.proofs_summary?.all ?? [];
    return {
      site: "keybase",
      platform: "Keybase",
      category: "dev",
      icon: "siKeybase",
      url: `https://keybase.io/${d.basics.username}`,
      username: d.basics.username,
      name: d.profile?.full_name,
      bio: d.profile?.bio,
      location: d.profile?.location,
      avatar: d.pictures?.primary?.url,
      joined: iso(d.basics.ctime),
      lastActive: iso(d.basics.mtime),
      fields: proofs.flatMap((p) => field(`Proof · ${p.proof_type}`, p.nametag, p.service_url)),
    };
  },
};
