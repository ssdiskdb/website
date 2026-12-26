// Opens every external link of the built site, and checks its #anchor. Run after the build.
import { readdirSync, readFileSync } from "node:fs";

const own = "https://ssdiskdb.manojgowda.in";
const files = readdirSync("build", { recursive: true }).map(String).filter((file) => file.endsWith(".html"));
const links = new Set();
for (const file of files) {
  for (const [, link] of readFileSync(`build/${file}`, "utf8").matchAll(/<a[^>]+href="(https?:[^"]+)"/g)) {
    if (!link.startsWith(own)) links.add(link.replaceAll("&amp;", "&"));
  }
}

const results = await Promise.all([...links].map(async (link) => {
  const [address, anchor] = link.split("#");
  try {
    const response = await fetch(address, { headers: { "user-agent": "site-link-check" }, signal: AbortSignal.timeout(30_000) });
    if (!response.ok) return `${link}: ${response.status}`;
    if (anchor && !(await response.text()).includes(`id="${anchor}"`)) return `${link}: no such section`;
  } catch (error) { return `${link}: ${error.message}`; }
}));
const broken = results.filter(Boolean);
if (broken.length) { console.error(broken.join("\n")); process.exit(1); }
console.log(`check-links: ${links.size} external links answer.`);
