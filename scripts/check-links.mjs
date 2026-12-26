// Opens every external link of the built site, and checks its #anchor. Run after the build.
import { readdirSync, readFileSync } from "node:fs";

const own = "https://ssdiskdb.manojgowda.in";
const files = readdirSync("build", { recursive: true }).map(String).filter((file) => file.endsWith(".html"));
const links = new Set();
for (const file of files) {
  for (const [, link] of readFileSync(`build/${file}`, "utf8").matchAll(/<a[^>]+href="(https?:[^"]+)"/g)) {
    if (!link.startsWith(own) && !link.includes("/edit/main/")) links.add(link.replaceAll("&amp;", "&"));
  }
}

// npmjs.com refuses scripts, so its links are not checked.
const queue = [...links].filter((link) => !link.startsWith("https://www.npmjs.com/") && !/^https?:\/\/(localhost|127\.)/.test(link));
const total = queue.length;
const results = [];
async function check(link) {
  const [address, anchor] = link.split("#");
  try {
    const response = await fetch(address, { headers: { "user-agent": "site-link-check" }, signal: AbortSignal.timeout(20_000) });
    if (!response.ok) return `${link}: ${response.status}`;
    if (anchor && !address.includes("github.com") && !(await response.text()).includes(`id="${anchor}"`)) return `${link}: no such section`;
  } catch (error) { return `${link}: ${error.message}`; }
}
await Promise.all(Array.from({ length: 12 }, async () => { while (queue.length) results.push(await check(queue.pop())); }));
const broken = results.filter(Boolean);
if (broken.length) { console.error(broken.join("\n")); process.exit(1); }
console.log(`check-links: ${total} external links answer.`);
