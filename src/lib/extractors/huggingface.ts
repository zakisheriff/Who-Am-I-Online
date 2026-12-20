import { getJson } from "../http";
import { field, iso, type Extractor } from "../checks";

type HF = {
  fullname?: string;
  avatarUrl?: string;
  isPro?: boolean;
  numModels?: number;
  numDatasets?: number;
  numSpaces?: number;
  numFollowers?: number;
  numFollowing?: number;
  numLikes?: number;
  details?: string;
  createdAt?: string;
  orgs?: { name: string }[];
};

export const huggingface: Extractor = {
  id: "huggingface",
  name: "Hugging Face",
  category: "dev",
  icon: "siHuggingface",
  pattern: /^[a-z0-9_.-]{2,42}$/i,
  async run(u, { signal }) {
    const r = await getJson<HF>(`https://huggingface.co/api/users/${encodeURIComponent(u)}/overview`, { signal });
    const d = r?.status === 200 ? r.data : null;
    if (!d || !("numFollowers" in d)) return null;
    const avatar = d.avatarUrl?.startsWith("/") ? `https://huggingface.co${d.avatarUrl}` : d.avatarUrl;
    return {
      site: "huggingface",
      platform: "Hugging Face",
      category: "dev",
      icon: "siHuggingface",
      url: `https://huggingface.co/${u}`,
      username: u,
      name: d.fullname,
      avatar,
      bio: d.details,
      followers: d.numFollowers,
      following: d.numFollowing,
      likes: d.numLikes,
      joined: iso(d.createdAt),
      fields: [
        ...field("Models", d.numModels),
        ...field("Datasets", d.numDatasets),
        ...field("Spaces", d.numSpaces),
        ...(d.isPro ? field("Plan", "PRO") : []),
        ...field("Orgs", d.orgs?.map((o) => o.name).join(", ")),
      ],
    };
  },
};
