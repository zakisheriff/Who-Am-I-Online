import type { Category, Profile } from "./types";

export type Ctx = { signal: AbortSignal };

/** A check that talks to a public API and returns a rich profile, or null when nothing exists. */
export type Extractor = {
  id: string;
  name: string;
  category: Category;
  icon?: string;
  /** Usernames this platform can never hold are skipped instantly. */
  pattern?: RegExp;
  run: (username: string, ctx: Ctx) => Promise<Profile | null>;
};

export const iso = (v: number | string | undefined | null, unit: "s" | "ms" = "s"): string | undefined => {
  if (v === undefined || v === null || v === "") return undefined;
  const d = typeof v === "number" ? new Date(unit === "s" ? v * 1000 : v) : new Date(v);
  return Number.isNaN(d.getTime()) || d.getFullYear() < 1995 ? undefined : d.toISOString();
};

export const num = (v: unknown): number | undefined => {
  const n = typeof v === "string" ? Number(v.replace(/[,\s]/g, "")) : typeof v === "number" ? v : NaN;
  return Number.isFinite(n) ? n : undefined;
};

export const str = (v: unknown): string | undefined => {
  if (typeof v !== "string") return undefined;
  const s = v.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return s || undefined;
};

export const field = (label: string, value: unknown, href?: string) => {
  const v = typeof value === "number" ? value.toLocaleString("en-US") : str(value);
  return v ? [{ label, value: v, href }] : [];
};
