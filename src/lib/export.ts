import { date } from "./format";
import type { Profile } from "./types";

const COLS: [string, (p: Profile) => string | number | undefined][] = [
  ["platform", (p) => p.platform],
  ["url", (p) => p.url],
  ["username", (p) => p.username],
  ["name", (p) => p.name],
  ["email", (p) => p.email],
  ["location", (p) => p.location],
  ["website", (p) => p.website],
  ["followers", (p) => p.followers],
  ["following", (p) => p.following],
  ["posts", (p) => p.posts],
  ["joined", (p) => p.joined],
  ["last_active", (p) => p.lastActive],
  ["bio", (p) => p.bio],
];

function download(name: string, type: string, data: string) {
  const url = URL.createObjectURL(new Blob([data], { type }));
  const a = Object.assign(document.createElement("a"), { href: url, download: name });
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const slug = (q: string) => q.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase() || "search";

export function exportJSON(q: string, profiles: Profile[]) {
  const clean = profiles.map(({ glyph: _g, ...p }) => p);
  download(`footprint-${slug(q)}.json`, "application/json", JSON.stringify({ query: q, exported: new Date().toISOString(), profiles: clean }, null, 2));
}

export function exportCSV(q: string, profiles: Profile[]) {
  const esc = (v: unknown) => {
    const s = v === undefined || v === null ? "" : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const rows = [COLS.map((c) => c[0]).join(","), ...profiles.map((p) => COLS.map(([, f]) => esc(f(p))).join(","))];
  download(`footprint-${slug(q)}.csv`, "text/csv", `\ufeff${rows.join("\n")}`);
}

export function toText(q: string, profiles: Profile[]) {
  const lines = [`Digital footprint for ${q}`, `${profiles.length} profiles · ${new Date().toUTCString()}`, ""];
  for (const p of profiles) {
    lines.push(`[${p.platform}] ${p.url}`);
    for (const [k, f] of COLS.slice(2)) {
      const v = f(p);
      if (v !== undefined && v !== "") lines.push(`  ${k}: ${k === "joined" || k === "last_active" ? date(String(v)) : v}`);
    }
    for (const fl of p.fields ?? []) lines.push(`  ${fl.label}: ${fl.value}`);
    lines.push("");
  }
  return lines.join("\n");
}

export function exportText(q: string, profiles: Profile[]) {
  download(`footprint-${slug(q)}.txt`, "text/plain", toText(q, profiles));
}

export function exportPrint(q: string, profiles: Profile[]) {
  const w = window.open("", "_blank");
  if (!w) return;
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
  const rows = profiles
    .map(
      (p) => `<tr><td><b>${esc(p.platform)}</b><br><a href="${esc(p.url)}">${esc(p.url)}</a></td><td>${esc(p.name ?? "")}<br>${esc(p.username ?? "")}</td><td>${esc(
        [p.email, p.location, p.joined && `Joined ${date(p.joined)}`].filter(Boolean).join(" · "),
      )}</td></tr>`,
    )
    .join("");
  w.document.write(`<!doctype html><title>Footprint report · ${esc(q)}</title>
<style>body{font:13px -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,system-ui,sans-serif;margin:32px;color:#111}h1{font-size:20px}table{border-collapse:collapse;width:100%}td{border-top:1px solid #ddd;padding:8px;vertical-align:top}a{color:#0a7d2c;word-break:break-all}</style>
<h1>Digital footprint report: ${esc(q)}</h1><p>${profiles.length} profiles found · ${new Date().toUTCString()}</p><table>${rows}</table>
<script>setTimeout(()=>print(),300)</script>`);
  w.document.close();
}
