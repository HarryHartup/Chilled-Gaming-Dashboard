// Fetches live free Steam giveaways from GamerPower and writes free.json.
// Keeps the old file if the API is down or returns nothing usable.
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const URL = "https://www.gamerpower.com/api/giveaways?platform=steam&sort-by=date";
const OUT = "free.json";

const res = await fetch(URL, { headers: { "User-Agent": "chilled-gaming-directory" } });
if (!res.ok) { console.log("API error", res.status, "- keeping existing file"); process.exit(0); }
const data = await res.json();
if (!Array.isArray(data)) { console.log("No giveaways returned - keeping existing file"); process.exit(0); }

const items = data
  .filter(g => (g.status || "Active") === "Active")
  .sort((a, b) => String(b.published_date).localeCompare(String(a.published_date)))
  .slice(0, 6)
  .map(g => ({
    id: g.id,
    title: g.title,
    type: g.type,
    worth: g.worth,
    url: g.open_giveaway_url || g.gamerpower_url,
    published: g.published_date,
    end: g.end_date,
  }));

if (!items.length) { console.log("Nothing matched - keeping existing file"); process.exit(0); }

const prev = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : {};
if (JSON.stringify(prev.items) === JSON.stringify(items)) { console.log("No changes"); process.exit(0); }

writeFileSync(OUT, JSON.stringify({ updated: new Date().toISOString(), source: "GamerPower", items }, null, 2));
console.log("Wrote", items.length, "items");
