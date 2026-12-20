import * as icons from "simple-icons";

type SI = { title: string; slug: string; path: string; hex: string };

const all = Object.values(icons as unknown as Record<string, SI>).filter((i) => i && typeof i === "object" && "path" in i);
const byKey = icons as unknown as Record<string, SI>;
const norm = (s: string) => s.toLowerCase().replace(/\.(com|net|org|io|me|tv|co|ru|de)$/, "").replace(/[^a-z0-9]/g, "");
const byName = new Map<string, SI>();
for (const i of all) {
  byName.set(norm(i.title), i);
  byName.set(i.slug, i);
}

function find(name: string, key?: string): SI | undefined {
  if (key && byKey[key]?.path) return byKey[key];
  return byName.get(norm(name)) ?? byName.get(norm(name.split(/[\s(·]/)[0]));
}

/** SVG path for a platform, from an explicit simple-icons key or a fuzzy name match. */
export function glyphFor(name: string, key?: string): string | undefined {
  return find(name, key)?.path;
}

/** The platform's own brand colour, as #rrggbb. */
export function brandFor(name: string, key?: string): string | undefined {
  const hex = find(name, key)?.hex;
  return hex ? `#${hex}` : undefined;
}
