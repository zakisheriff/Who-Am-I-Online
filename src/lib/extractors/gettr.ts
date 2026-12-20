import type { Extractor } from "../checks";
import { getJson } from "../http";

type GettrResp = {
  rc?: string;
  result?: {
    data?: {
      username?: string;
      nickname?: string;
      dsc?: string;
      ico?: string;
      bgimg?: string;
      flw?: number | string;
      flg?: number | string;
      cdate?: number;
      location?: string;
    };
  };
};

export const gettr: Extractor = {
  id: "gettr",
  name: "GETTR",
  category: "social",
  pattern: /^[a-z0-9_]{1,30}$/i,
  async run(u, { signal }) {
    const r = await getJson<GettrResp>(`https://api.gettr.com/s/uinf/${encodeURIComponent(u)}`, { signal });
    const d = r?.status === 200 && r.data?.rc === "OK" ? r.data.result?.data : undefined;
    if (!d?.username) return null;
    return {
      site: "gettr",
      platform: "GETTR",
      category: "social",
      url: `https://gettr.com/user/${d.username}`,
      username: d.username,
      name: d.nickname,
      bio: d.dsc,
      avatar: d.ico ? (d.ico.startsWith("http") ? d.ico : `https://media.gettr.com/${d.ico}`) : undefined,
      banner: d.bgimg ? (d.bgimg.startsWith("http") ? d.bgimg : `https://media.gettr.com/${d.bgimg}`) : undefined,
      location: d.location,
      followers: d.flw !== undefined ? Number(d.flw) : undefined,
      following: d.flg !== undefined ? Number(d.flg) : undefined,
      joined: d.cdate ? new Date(d.cdate).toISOString() : undefined,
    };
  },
};
