// Adds schema.org JSON-LD to built pages (postBuild, so it sees final titles,
// descriptions and last-update dates):
//   - every documentation page: TechArticle, with dateModified taken from the
//     page's git-based "Last updated" time (genuine, never invented);
// Site-wide Organization, WebSite and SoftwareApplication data come from headTags in
// docusaurus.config.ts; blog posts get BlogPosting from Docusaurus itself.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ORIGIN = "https://ssdiskdb.manojgowda.in";
const SOFTWARE_ID = `${ORIGIN}/#software`;
const ORGANIZATION_ID = `${ORIGIN}/#organization`;
const WEBSITE_ID = `${ORIGIN}/#website`;

const decode = (text) => text.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const json = (data) => JSON.stringify(data).replace(/</g, "\\u003c");

function inject(file, data) {
  const html = readFileSync(file, "utf8");
  const tag = `<script type="application/ld+json">${json(data)}</script>`;
  writeFileSync(file, html.replace("</head>", `${tag}</head>`));
}

export default function structuredDataPlugin() {
  return {
    name: "ssdiskdb-structured-data",
    async postBuild({ outDir, routesPaths }) {
      for (const route of routesPaths) {
        // Tag and author listings are thin navigation pages: keep them crawlable
        // for links, but out of the index (they are also out of the sitemap).
        if (route.startsWith("/blog/tags/") || route.startsWith("/blog/authors/")) {
          const listing = join(outDir, route.slice(1), "index.html");
          if (existsSync(listing)) {
            const html = readFileSync(listing, "utf8");
            if (!html.includes('name="robots"')) writeFileSync(listing, html.replace("</head>", '<meta name="robots" content="noindex, follow"></head>'));
          }
          continue;
        }
        if (!route.endsWith("/") || route.startsWith("/search/") || route.startsWith("/blog/") || route === "/blog") continue;
        const file = join(outDir, route.slice(1), "index.html");
        if (!existsSync(file)) continue;
        const html = readFileSync(file, "utf8");
        if (!html.includes("theme-doc-markdown")) continue; // documentation pages only
        const title = decode(html.match(/<title[^>]*>([^<]*)<\/title>/)?.[1] ?? "").replace(/ \| SSDiskDB$/, "");
        const description = decode(html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/)?.[1] ?? "");
        const modified = html.match(/<time datetime="([^"]+)"/)?.[1];
        inject(file, {
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: title,
          description,
          url: `${ORIGIN}${route}`,
          mainEntityOfPage: `${ORIGIN}${route}`,
          inLanguage: "en",
          ...(modified ? { dateModified: modified } : {}),
          about: { "@id": SOFTWARE_ID },
          isPartOf: { "@id": WEBSITE_ID },
          publisher: { "@id": ORGANIZATION_ID },
          image: `${ORIGIN}/images/og-image.png`
        });
      }
    }
  };
}
