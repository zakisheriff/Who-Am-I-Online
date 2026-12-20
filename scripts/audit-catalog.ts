/*
 * Removes catalog rules that report a profile for usernames nobody owns.
 *   npx tsx scripts/audit-catalog.ts
 */
import { readFileSync, writeFileSync } from "node:fs";
import { CATALOG, checkCatalog } from "../src/lib/catalog";

const ghosts = Array.from({ length: 2 }, () => `qz${Math.random().toString(36).slice(2, 9)}v${Date.now() % 97}`);

async function hitsFor(u: string) {
  const hits = new Set<string>();
  let i = 0;
  const signal = new AbortController().signal;
  await Promise.all(
    Array.from({ length: 250 }, async () => {
      while (i < CATALOG.length) {
        const e = CATALOG[i++];
        if (await checkCatalog(e, u, signal).catch(() => null)) hits.add(e.n);
      }
    }),
  );
  return hits;
}

async function main() {
  const bad = new Set<string>();
  for (const g of ghosts) {
    const h = await hitsFor(g);
    console.log(`${g}: ${h.size} false positives`);
    h.forEach((n) => bad.add(n));
  }
  const path = "src/data/catalog.json";
  const list = JSON.parse(readFileSync(path, "utf8")) as { n: string }[];
  const kept = list.filter((e) => !bad.has(e.n));
  writeFileSync(path, JSON.stringify(kept));
  console.log(`removed ${list.length - kept.length}: ${[...bad].join(", ")}`);
}

main().then(() => process.exit(0));
