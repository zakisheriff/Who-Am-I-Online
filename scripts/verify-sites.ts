/* Checks every site rule against a real account and a random one. Run: npx tsx scripts/verify-sites.ts [id...] */
import { SITES } from "../src/lib/sites";
import { probe } from "../src/lib/probe";

const only = process.argv.slice(2);
const list = only.length ? SITES.filter((s) => only.includes(s.id)) : SITES;
const ghost = () => `qz${Math.random().toString(36).slice(2, 10)}x`;

async function main() {
  const bad: string[] = [];
  let i = 0;
  const queue = [...list];
  await Promise.all(
    Array.from({ length: 12 }, async () => {
      while (queue.length) {
        const s = queue.shift()!;
        const sig = AbortSignal.timeout(20000);
        const [hit, miss] = await Promise.all([probe(s, s.known, sig), probe(s, ghost(), sig)]);
        const ok = !!hit && !miss;
        i++;
        const why = !hit ? "MISS known" : miss ? "FALSE POSITIVE" : "";
        console.log(`${ok ? "ok  " : "FAIL"} ${s.id.padEnd(16)} ${why} ${hit?.name ? `· ${hit.name}` : ""}${hit?.avatar ? " · img" : ""}`);
        if (!ok) bad.push(s.id);
      }
    }),
  );
  console.log(`\n${list.length - bad.length}/${list.length} passing`);
  if (bad.length) console.log("failing:", bad.join(" "));
}
main();
