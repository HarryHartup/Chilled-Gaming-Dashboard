// Probes services that have no public status feed and writes status.json.
// i: 0 = fine, 2 = not responding. Only writes when something changed.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
const OUT = "status.json";

async function probe(n, url, page, ok) {
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(8000), headers: { "User-Agent": "chilled-gaming-status" } });
    const t = await r.text();
    return ok(r, t) ? { n, i: 0, page } : { n, i: 2, msg: "not responding properly", page };
  } catch { return { n, i: 2, msg: "not responding", page }; }
}

const items = [
  await probe("Steam", "https://api.steampowered.com/ISteamWebAPIUtil/GetServerInfo/v1/", "https://steamstat.us/", (r, t) => r.ok && t.includes("servertime")),
];

const prev = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")).items : null;
if (JSON.stringify(prev) === JSON.stringify(items)) { console.log("No change"); process.exit(0); }
writeFileSync(OUT, JSON.stringify({ checked: new Date().toISOString(), items }, null, 2));
console.log("Wrote", items);
