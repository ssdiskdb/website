// Runs after the build: every page exists, with a canonical address, a description and a sitemap entry.
import { existsSync, readFileSync } from "node:fs";

const origin = "https://ssdiskdb.manojgowda.in";
const pages = ["/", "/features/", "/ssdiskdb-vs-redis/", "/architecture/", "/performance/", "/languages/", "/install/", "/roadmap/", "/community/", "/ai/",
  "/nodejs/", "/bun/", "/deno/", "/python/", "/go/", "/blog/", "/docs/", "/docs/api/", "/docs/commands/", "/docs/features/", "/docs/guides/", "/docs/how-to/",
  "/docs/sdks/nodejs/", "/docs/sdks/python/", "/docs/sdks/go/", "/docs/sdks/rust/", "/docs/sdks/java/", "/docs/cli/", "/docs/dashboard/", "/docs/security/",
  "/docs/rest-api/", "/docs/grpc/", "/docs/resp/", "/docs/architecture/benchmarks/", "/docs/guides/upgrade-to-1-0/", "/docs/guides/migrate-from-redis/",
  "/docs/ai/", ...["overview", "architecture", "keys-and-data", "languages", "roadmap",
    "memory", "memory/short-term", "memory/long-term", "memory/conversation-history", "memory/user-preferences",
    "caching", "caching/responses", "caching/prompts", "caching/embeddings", "caching/tool-responses",
    "agents", "agents/state", "agents/checkpointing", "agents/multi-agent", "agents/task-queues", "agents/locks",
    "rag", "rag/chunk-storage", "rag/retrieval-caching", "rag/embedding-storage", "rag/document-processing",
    "infrastructure", "infrastructure/rate-limiting", "infrastructure/token-usage", "infrastructure/inference-queues",
    "infrastructure/model-metadata", "infrastructure/prompt-versioning", "infrastructure/human-feedback",
    "integrations", "integrations/langchain", "integrations/langgraph", "integrations/crewai", "integrations/llamaindex",
    "integrations/autogen", "integrations/vercel-ai-sdk", "integrations/ollama", "integrations/mcp",
    "examples", "examples/chat-application", "examples/coding-agent", "examples/rag-application",
    "examples/multi-agent-system", "examples/local-assistant"].map((page) => `/docs/ai/${page}/`)];
const problems = [];
const sitemap = readFileSync("build/sitemap.xml", "utf8");

for (const page of pages) {
  const file = `build${page}index.html`;
  if (!existsSync(file)) { problems.push(`${page}: missing`); continue; }
  const html = readFileSync(file, "utf8");
  if (!html.match(/<link[^>]+rel="canonical"[^>]*>/)?.[0].includes(`href="${origin}${page}"`)) problems.push(`${page}: wrong canonical address`);
  if ((html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/)?.[1] ?? "").length < 50) problems.push(`${page}: no description`);
  if ((html.match(/<h1/g) ?? []).length !== 1) problems.push(`${page}: needs exactly one h1`);
  if (!sitemap.includes(`<loc>${origin}${page}</loc>`)) problems.push(`${page}: not in the sitemap`);
}
if (readFileSync("build/CNAME", "utf8").trim() !== "ssdiskdb.manojgowda.in") problems.push("wrong CNAME");

if (!readFileSync("build/llms.txt", "utf8").includes(`${origin}/ai/`)) problems.push("llms.txt must lead to the guide for AI agents");

if (!readFileSync("build/ai/index.html", "utf8").includes('id="setup"')) problems.push("/ai/#setup, the guide for coding agents, must exist");

if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log(`check-site: ${pages.length} pages are fine.`);
