#!/usr/bin/env node
import { parseArgs } from "node:util";

const help = `Speedlead CLI 1.0.0
Usage: speedlead [--q TEXT] [--location CITY_OR_ZIP] [--trade NAME] [--es] [--sandbox]
       speedlead --generate-key

Search returns JSON. Use --sandbox for sample data and --es for Spanish.
Optional: set SPEEDLEAD_API_KEY to a free search key. Keep it out of URLs.
Examples:
  speedlead --q concrete --location Durham --sandbox
  speedlead --es --q grúas --location Caldwell
Docs: https://speedlead.app/docs`;

async function main() {
  const { values } = parseArgs({
    options: {
      help: { type: "boolean", short: "h" },
      version: { type: "boolean", short: "v" },
      q: { type: "string" },
      location: { type: "string" },
      trade: { type: "string" },
      es: { type: "boolean" },
      sandbox: { type: "boolean" },
      "generate-key": { type: "boolean" },
    },
  });
  if (values.help) return console.log(help);
  if (values.version) return console.log("1.0.0");
  const issue = values["generate-key"];
  const filters = ["q", "location", "trade"];
  if (issue && (values.sandbox || filters.some(k => values[k] !== undefined)))
    throw new Error("Use --generate-key separately from search options.");
  const action = issue ? "keys" : values.sandbox ? "sandbox/search" : "search";
  const url = new URL((values.es ? "/es" : "") + "/api/v1/" + action, "https://speedlead.app");
  for (const name of filters) if (values[name]) url.searchParams.set(name, values[name]);
  const headers = { Accept: "application/json", "User-Agent": "Speedlead-CLI/1.0.0" };
  if (!issue && process.env.SPEEDLEAD_API_KEY)
    headers["X-API-Key"] = process.env.SPEEDLEAD_API_KEY;
  const res = await fetch(url, {
    method: issue ? "POST" : "GET", headers, redirect: "error",
    signal: AbortSignal.timeout(15000),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error(data?.message || "Unexpected API response (HTTP " + res.status + ")");
  console.log(JSON.stringify(data, null, 2));
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
