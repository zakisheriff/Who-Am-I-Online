import { createHash } from "node:crypto";
import { CATALOG, checkCatalog, hostOf } from "./catalog";
import { EXTRACTORS } from "./extractors";
import { github } from "./extractors/github";
import { gravatarProfile, type GravatarEntry } from "./extractors/gravatar";
import { checkTrace, get, getJson } from "./http";
import { glyphFor } from "./icons";
import { parseMeta } from "./meta";
import { placeName } from "./place";
import { probe } from "./probe";
import { SITES } from "./sites";
import type { Category, Mode, Profile, StreamEvent } from "./types";

type Task = {
  key: string;
  platform: string;
  category: Category;
  url?: string;
  run: (signal: AbortSignal) => Promise<Profile | null>;
  /** The same check for a username that cannot exist. A match means the site answers yes to everything. */
  control?: (signal: AbortSignal) => Promise<Profile | null>;
};

/** A fresh random name per search, so sites cannot special-case it. */
const ghostName = () => `zq${Math.random().toString(36).slice(2, 10).replace(/[0-9]/g, "x")}`;

const COVERED = new Set<string>([
  ...EXTRACTORS.flatMap((e) => e.hosts),
  ...SITES.map((s) => hostOf(s.url)),
]);

const CATALOG_TASKS = CATALOG.filter((e) => !COVERED.has(hostOf(e.u)));

export const TOTAL_PLATFORMS = EXTRACTORS.length + SITES.length + CATALOG_TASKS.length;

export type PlatformInfo = { name: string; category: Category; host: string };

/** Every platform a search checks, for the public list. */
export function platformList(): PlatformInfo[] {
  const clean = (h: string) => h.replace(/^www\./, "").replace(/\{u\}\.?/, "");
  return [
    ...EXTRACTORS.map(({ x, hosts }) => ({ name: x.name, category: x.category, host: clean(hosts[0] ?? "") })),
    ...SITES.map((s) => ({ name: s.name, category: s.category, host: clean(hostOf(s.url)) })),
    ...CATALOG_TASKS.map((e) => ({ name: e.n.replace(/\{username\}\.?/, ""), category: e.g as Category, host: clean(hostOf(e.u)) })),
  ].sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const USERNAME_RE = /^[\p{L}\p{N}._\- ]{1,40}$/u;
export const PHONE_RE = /^\+?[\d\s().-]{7,20}$/;

export function phoneDigits(raw: string) {
  return raw.replace(/\D/g, "");
}

function usernameTasks(u: string): Task[] {
  const ghost = ghostName();
  return [
    ...EXTRACTORS.map(({ x }) => ({
      key: x.id,
      platform: x.name,
      category: x.category,
      run: (signal: AbortSignal) => (x.pattern && !x.pattern.test(u) ? Promise.resolve(null) : x.run(u, { signal })),
    })),
    ...SITES.map((s) => ({ key: s.id, platform: s.name, category: s.category, url: s.url.replace("{u}", encodeURIComponent(u)), run: (signal: AbortSignal) => probe(s, u, signal), control: (signal: AbortSignal) => probe(s, ghost, signal) })),
    ...CATALOG_TASKS.map((e) => ({ key: `c:${e.n}`, platform: e.n, category: e.g as Category, url: e.u.replace("{u}", encodeURIComponent(u)), run: (signal: AbortSignal) => checkCatalog(e, u, signal), control: (signal: AbortSignal) => checkCatalog(e, ghost, signal) })),
  ];
}

function emailTasks(email: string): Task[] {
  const lower = email.trim().toLowerCase();
  const md5 = createHash("md5").update(lower).digest("hex");
  return [
    {
      key: "gravatar-email",
      platform: "Gravatar (email)",
      category: "social",
      async run(signal) {
        const r = await getJson<{ entry?: GravatarEntry[] }>(`https://en.gravatar.com/${md5}.json`, {
          signal,
          headers: { "User-Agent": "who-am-i-online/1.0" },
        });
        const d = r?.status === 200 ? r.data?.entry?.[0] : null;
        if (!d) return null;
        return { ...gravatarProfile(d), site: "gravatar-email", email: lower };
      },
    },
    {
      key: "github-email",
      platform: "GitHub (email)",
      category: "dev",
      async run(signal) {
        const token = process.env.GITHUB_TOKEN;
        const r = await getJson<{ items?: { login: string }[] }>(
          `https://api.github.com/search/users?q=${encodeURIComponent(`${lower} in:email`)}`,
          { signal, headers: token ? { Authorization: `Bearer ${token}` } : {} },
        );
        const login = r?.data?.items?.[0]?.login;
        if (!login) return null;
        const p = await github.run(login, { signal });
        return p ? { ...p, site: "github-email", email: p.email ?? lower } : null;
      },
    },
  ];
}

function phoneTasks(raw: string): Task[] {
  const digits = phoneDigits(raw);
  if (digits.length < 7 || digits.length > 15) return [];
  const e164 = `+${digits}`;
  return [
    {
      key: "telegram-phone",
      platform: "Telegram (phone)",
      category: "social",
      icon: "siTelegram",
      url: `https://t.me/${e164}`,
      async run(signal) {
        const url = `https://t.me/${e164}`;
        const r = await get(url, { signal, timeout: 8000 });
        if (!r || r.status !== 200 || !r.text.includes("tgme_page_title")) return null;
        const m = parseMeta(r.text);
        const title = m.title?.replace(/^Telegram:\s*/i, "").trim();
        if (!title || /^contact\s+@/i.test(title) || title.toLowerCase() === "telegram") return null;
        return {
          site: "telegram-phone",
          platform: "Telegram",
          category: "social",
          icon: "siTelegram",
          url,
          name: title,
          bio: m.description,
          avatar: m.image,
          fields: [{ label: "Phone", value: e164 }],
        };
      },
    } as Task & { icon?: string },
  ];
}

export function localPart(email: string) {
  return email.split("@")[0].split("+")[0].replace(/[^\p{L}\p{N}._-]/gu, "");
}

export async function runSearch(opts: {
  query: string;
  mode: Mode;
  signal: AbortSignal;
  emit: (e: StreamEvent) => void;
  concurrency?: number;
}) {
  const { query, mode, signal, emit } = opts;
  const started = Date.now();
  const q = query.trim();
  let tasks: Task[];
  if (mode === "email") {
    const u = localPart(q);
    tasks = [...emailTasks(q), ...(u.length >= 2 ? usernameTasks(u) : [])];
  } else if (mode === "phone") {
    tasks = phoneTasks(q);
  } else {
    tasks = usernameTasks(q.replace(/^@/, ""));
  }

  const total = tasks.length;
  emit({ type: "start", total, query: q, mode });

  let checked = 0;
  let found = 0;
  let lastProgress = 0;
  const seen = new Set<string>();
  let i = 0;

  const worker = async () => {
    while (!signal.aborted) {
      const t = tasks[i++];
      if (!t) return;
      let p: Profile | null = null;
      const trace = { blocked: false };
      try {
        p = await checkTrace.run(trace, () => t.run(signal));
        if (p && t.control && !signal.aborted) {
          const fake = await t.control(signal).catch(() => null);
          if (fake) {
            p = null;
            trace.blocked = true;
          }
        }
      } catch {
        p = null;
      }
      if (!p && !signal.aborted) emit({ type: "miss", platform: t.platform, category: t.category, url: t.url, blocked: trace.blocked });
      checked++;
      if (p && !signal.aborted) {
        const dedupe = p.url.toLowerCase().replace(/\/$/, "");
        if (!seen.has(dedupe)) {
          seen.add(dedupe);
          found++;
          p.glyph = glyphFor(p.platform, p.icon);
          if (p.location) p.location = placeName(p.location);
          emit({ type: "hit", profile: p });
        }
      }
      const now = Date.now();
      if (now - lastProgress > 200 || checked === total) {
        lastProgress = now;
        emit({ type: "progress", checked, total });
      }
    }
  };

  await Promise.all(Array.from({ length: Math.min(opts.concurrency ?? 220, total) }, worker));
  if (!signal.aborted) emit({ type: "done", checked, found, ms: Date.now() - started });
}
