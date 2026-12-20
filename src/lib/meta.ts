const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  "#39": "'",
  "#x27": "'",
  "#x2F": "/",
};

export function decode(s: string): string {
  return s
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+|#39);/gi, (m, e: string) => {
      if (ENTITIES[e]) return ENTITIES[e];
      if (e[0] === "#") {
        const n = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
        return Number.isFinite(n) ? String.fromCodePoint(n) : m;
      }
      return m;
    })
    .replace(/\s+/g, " ")
    .trim();
}

export type Meta = {
  title?: string;
  description?: string;
  image?: string;
  siteName?: string;
};

function attr(tag: string, name: string): string | undefined {
  const m = tag.match(new RegExp(`${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, "i"));
  return m ? (m[2] ?? m[3]) : undefined;
}

export function parseMeta(html: string): Meta {
  const head = html.slice(0, 200_000);
  const out: Meta = {};
  const tags = head.match(/<meta\b[^>]*>/gi) ?? [];
  for (const tag of tags) {
    const key = (attr(tag, "property") ?? attr(tag, "name") ?? "").toLowerCase();
    const content = attr(tag, "content");
    if (!content) continue;
    const v = decode(content);
    if (!v) continue;
    if ((key === "og:title" || key === "twitter:title") && !out.title) out.title = v;
    else if ((key === "og:description" || key === "twitter:description" || key === "description") && !out.description)
      out.description = v;
    else if ((key === "og:image" || key === "twitter:image" || key === "twitter:image:src") && !out.image) out.image = v;
    else if (key === "og:site_name" && !out.siteName) out.siteName = v;
  }
  if (!out.title) {
    const t = head.match(/<title[^>]*>([^<]*)<\/title>/i);
    if (t) out.title = decode(t[1]);
  }
  return out;
}

export function absolutize(src: string | undefined, base: string): string | undefined {
  if (!src) return undefined;
  try {
    return new URL(src, base).toString();
  } catch {
    return undefined;
  }
}

const GENERIC_TITLE = /^(gifs?|home|profile|user( profile)?|page not found|not found|404|error|loading\.*|welcome|log ?in|sign ?in|sign ?up|untitled)$/i;

/** Titles of search-result pages, never a real profile. */
export const SEARCH_TITLE = /(\bsearch\b|search results|поиск|результаты поиска|suche|recherche|búsqueda)/i;

const POSSESSIVE = /^(.{2,60}?)(?:'s|’s)\s+(?:profile|closet|channel|page|porn|videos?|photos?|on\b|account|blog|music|stats|playlists?|world|uploads?|portfolio)/i;

export function cleanTitle(title: string | undefined, platform: string, username?: string): string | undefined {
  if (!title) return undefined;
  let t = title.replace(/&#0?39;/g, "'");
  if (SEARCH_TITLE.test(t)) return undefined;
  const seps = [" | ", " - ", " — ", " – ", " · ", " on ", " • "];
  for (const s of seps) {
    const i = t.lastIndexOf(s);
    if (i > 0 && t.slice(i + s.length).toLowerCase().includes(platform.toLowerCase().split(" ")[0])) t = t.slice(0, i);
  }
  const own = t.match(POSSESSIVE);
  if (own) t = own[1];
  t = t
    .replace(/\s*\(@[^)]+\).*$/, "")
    .replace(/'s$/i, "")
    .replace(/^profile of /i, "")
    .replace(/\s+(profile|user profile|streamer overview.*)$/i, "")
    .trim();
  if (!t || t.toLowerCase() === platform.toLowerCase() || GENERIC_TITLE.test(t)) return undefined;
  // A long title with nothing of the username in it is the site's own tagline.
  if (username) {
    const norm = (x: string) => x.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]/g, "");
    const u = norm(username);
    const n = norm(t);
    const overlap = u.length >= 4 && (n.includes(u.slice(0, 4)) || u.includes(n.slice(0, 4)));
    if (!overlap && t.split(/\s+/).length > 4) return undefined;
  }
  return t.length > 80 ? `${t.slice(0, 77)}…` : t;
}
