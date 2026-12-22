import { createHash } from "node:crypto";
import { CATALOG, checkCatalog, hostOf } from "./catalog";
import { EXTRACTORS } from "./extractors";
import { github } from "./extractors/github";
import { gravatarProfile, type GravatarEntry } from "./extractors/gravatar";
import { checkTrace, getJson } from "./http";
import { brandFor, glyphFor } from "./icons";
import { placeName } from "./place";
import { isRegistered, REGISTERED } from "./registered";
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

const MASK = "abcdefghiklmnoprstuvwxyz";

/** Adult sites keep their place in the public list, with placeholder text in place of the name. */
export function publicPlatformList(): (PlatformInfo & { hidden?: boolean })[] {
  return platformList().map((p, i) =>
    p.category === "adult"
      ? {
          name: Array.from({ length: Math.max(6, Math.min(16, p.name.length)) }, (_, j) => MASK[(i * 7 + j * 13) % MASK.length]).join(""),
          host: "hidden.site",
          category: p.category,
          hidden: true,
        }
      : p,
  );
}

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
export const USERNAME_RE = /^[\p{L}\p{N}._-]{1,40}$/u;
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
    {
      key: "spotify-email",
      platform: "Spotify (email)",
      category: "music",
      url: "https://open.spotify.com/",
      async run(signal) {
        const r = await getJson<{ status?: number; errors?: { email?: string } }>(
          `https://spclient.wg.spotify.com/signup/public/v1/account?validate=1&email=${encodeURIComponent(lower)}`,
          { signal },
        );
        if (!r || r.status !== 200) return null;
        if (r.data?.status !== 20 && !r.data?.errors?.email?.toLowerCase().includes("already registered")) return null;
        return {
          site: "spotify-email",
          platform: "Spotify",
          category: "music",
          icon: "siSpotify",
          url: "https://open.spotify.com/",
          email: lower,
        };
      },
    },
    {
      key: "x-email",
      platform: "X (Twitter) (email)",
      category: "social",
      url: "https://x.com/",
      async run(signal) {
        const r = await getJson<{ taken?: boolean }>(
          `https://api.twitter.com/i/users/email_available.json?email=${encodeURIComponent(lower)}`,
          { signal },
        );
        if (!r || r.status !== 200 || r.data?.taken !== true) return null;
        return {
          site: "x-email",
          platform: "X (Twitter)",
          category: "social",
          icon: "siX",
          url: "https://x.com/",
          email: lower,
        };
      },
    },
    {
      key: "wordpress-email",
      platform: "WordPress.com (email)",
      category: "writing",
      url: "https://wordpress.com/",
      async run(signal) {
        const r = await getJson<{ passwordless?: boolean; email_verified?: boolean }>(
          `https://public-api.wordpress.com/rest/v1.1/users/${encodeURIComponent(lower)}/auth-options`,
          { signal },
        );
        if (!r || r.status !== 200 || (!r.data?.passwordless && !r.data?.email_verified)) return null;
        return {
          site: "wordpress-email",
          platform: "WordPress.com",
          category: "writing",
          icon: "siWordpress",
          url: "https://wordpress.com/",
          email: lower,
        };
      },
    },
    {
      key: "freelancer-email",
      platform: "Freelancer (email)",
      category: "professional",
      url: "https://www.freelancer.com/",
      async run(signal) {
        const r = await getJson<{ error_code?: string }>(
          "https://www.freelancer.com/api/users/0.1/users/check?compact=true",
          {
            signal,
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ user: { email: lower } }),
          },
        );
        if (!r || (r.status !== 409 && !r.data?.error_code?.includes("EMAIL_TAKEN"))) return null;
        return {
          site: "freelancer-email",
          platform: "Freelancer",
          category: "professional",
          icon: "siFreelancer",
          url: "https://www.freelancer.com/",
          email: lower,
        };
      },
    },
    {
      key: "replit-email",
      platform: "Replit (email)",
      category: "dev",
      url: "https://replit.com/",
      async run(signal) {
        const r = await getJson<{ exists?: boolean }>("https://replit.com/data/user/exists", {
          signal,
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Requested-With": "XMLHttpRequest",
            Origin: "https://replit.com",
            Referer: "https://replit.com/signup",
          },
          body: JSON.stringify({ email: lower }),
        });
        if (!r || r.status !== 200 || r.data?.exists !== true) return null;
        return {
          site: "replit-email",
          platform: "Replit",
          category: "dev",
          icon: "siReplit",
          url: "https://replit.com/",
          email: lower,
        };
      },
    },
    {
      key: "xposedornot-email",
      platform: "Data Breaches (XposedOrNot)",
      category: "other",
      url: `https://xposedornot.com/`,
      async run(signal) {
        const r = await getJson<{ status?: string; breaches?: string[][] }>(
          `https://api.xposedornot.com/v1/check-email/${encodeURIComponent(lower)}`,
          { signal },
        );
        const list = r?.status === 200 && r.data?.status === "success" ? (r.data.breaches?.[0] ?? []) : [];
        if (!list.length) return null;
        return {
          site: "xposedornot-email",
          platform: "Breach Exposure",
          category: "other",
          url: "https://xposedornot.com/",
          email: lower,
          bio: `Found in ${list.length} public data ${list.length === 1 ? "breach" : "breaches"}: ${list.slice(0, 8).join(", ")}${list.length > 8 ? ` (+${list.length - 8} more)` : ""}`,
          fields: [{ label: "Breaches", value: list.slice(0, 12).join(", ") }],
        };
      },
    },
    ...REGISTERED.map(
      (s): Task => ({
        key: `${s.id}-email`,
        platform: `${s.name} (email)`,
        category: s.category,
        url: s.url,
        run: async (signal) =>
          (await isRegistered(s, lower, signal)) ? { site: `${s.id}-email`, platform: s.name, category: s.category, url: s.url, email: lower } : null,
      }),
    ),
    ...(/@(gmail|googlemail)\.com$/.test(lower)
      ? [
          {
            key: "gmail-provider",
            platform: "Google / Gmail",
            category: "other" as const,
            url: "https://myaccount.google.com/",
            async run() {
              return {
                site: "gmail-provider",
                platform: "Google / Gmail",
                category: "other" as const,
                icon: "siGmail",
                url: "https://myaccount.google.com/",
                email: lower,
              };
            },
          },
        ]
      : /@(outlook|hotmail|live|msn)\.com$/.test(lower)
        ? [
            {
              key: "microsoft-provider",
              platform: "Microsoft / Outlook",
              category: "other" as const,
              url: "https://account.microsoft.com/",
              async run() {
                return {
                  site: "microsoft-provider",
                  platform: "Microsoft / Outlook",
                  category: "other" as const,
                  url: "https://account.microsoft.com/",
                  email: lower,
                };
              },
            },
          ]
        : []),
  ];
}

/**
 * Phone mode checks no sites. Linking a number to a person needs account-recovery
 * or contact-sync lookups, which would hand anyone a stranger's identity. The
 * results page shows where numbers get listed and how to remove them instead.
 */
function phoneTasks(): Task[] {
  return [];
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
  const local = mode === "email" ? localPart(q) : "";
  if (mode === "email") {
    tasks = [...emailTasks(q), ...(local.length >= 2 ? usernameTasks(local) : [])];
  } else if (mode === "phone") {
    tasks = phoneTasks();
  } else {
    tasks = usernameTasks(q.replace(/^@/, ""));
  }

  let total = tasks.length;
  emit({ type: "start", total, query: q, mode });

  let checked = 0;
  let found = 0;
  let lastProgress = 0;
  const seen = new Set<string>();
  const searchedHandles = new Set<string>(local ? [local.toLowerCase()] : []);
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
          p.brand = brandFor(p.platform, p.icon);
          if (p.location) p.location = placeName(p.location);
          emit({ type: "hit", profile: p });

          if (mode === "email" && (t.key === "github-email" || t.key === "gravatar-email") && p.username) {
            const handle = p.username.replace(/^@/, "").trim();
            if (handle.length >= 2 && !searchedHandles.has(handle.toLowerCase()) && searchedHandles.size < 3) {
              searchedHandles.add(handle.toLowerCase());
              tasks.push(...usernameTasks(handle));
              total = tasks.length;
            }
          }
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
