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

/** SVG path for a platform, from an explicit simple-icons key or a fuzzy name match. */
export function glyphFor(name: string, key?: string): string | undefined {
  if (key && byKey[key]?.path) return byKey[key].path;
  return byName.get(norm(name))?.path ?? byName.get(norm(name.split(/[\s(·]/)[0]))?.path;
}
