const compactFmt = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });
const dateFmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" });

export const compact = (n: number) => (n < 10000 ? n.toLocaleString("en-US") : compactFmt.format(n));

export const date = (iso?: string) => {
  if (!iso) return "";
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : dateFmt.format(d);
};

export const seconds = (ms?: number) => (ms === undefined ? "" : `${(ms / 1000).toFixed(1)}s`);

export const CATEGORY_LABEL: Record<string, string> = {
  social: "Social",
  dev: "Tech",
  gaming: "Gaming",
  music: "Music",
  video: "Video",
  art: "Art",
  writing: "Writing",
  professional: "Work",
  finance: "Money",
  shopping: "Shopping",
  community: "Community",
  forum: "Forums",
  adult: "Adult",
  dating: "Dating",
  other: "Other",
};

export const hostname = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};
