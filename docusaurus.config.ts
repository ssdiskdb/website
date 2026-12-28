import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";
import { themes as prismThemes } from "prism-react-renderer";
import structuredDataPlugin from "./plugins/structured-data.mjs";

const origin = "https://ssdiskdb.manojgowda.in";
const website = "https://github.com/ssdiskdb/website";
const source = "https://github.com/manojgowdain/ssdiskdb";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": `${origin}/#software`,
      name: "SSDiskDB",
      url: `${origin}/`,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Linux, macOS, Windows",
      license: "https://www.apache.org/licenses/LICENSE-2.0",
      description: "An open-source, disk-first key-value database that works with Redis clients. Applications use it for caches, sessions and queues, and for AI memory, LLM response caching and agent state.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      sameAs: [source, "https://ssdiskdb.js.org", "https://www.npmjs.com/package/@manojgowdain/ssdiskdb", "https://pypi.org/project/ssdiskdb/"],
    },
    { "@type": "Organization", "@id": `${origin}/#organization`, name: "SSDiskDB", url: `${origin}/`, logo: `${origin}/images/android-chrome-512x512.png` },
    { "@type": "WebSite", "@id": `${origin}/#website`, name: "SSDiskDB", url: `${origin}/`, inLanguage: "en" },
  ],
};

const config: Config = {
  title: "SSDiskDB",
  tagline: "Persistent Storage. Intelligent Caching.",
  favicon: "images/favicon.ico",
  url: origin,
  baseUrl: "/",
  trailingSlash: true,
  organizationName: "ssdiskdb",
  projectName: "website",
  onBrokenLinks: "throw",
  onBrokenAnchors: "throw",
  onDuplicateRoutes: "throw",
  markdown: { format: "detect", mermaid: true, hooks: { onBrokenMarkdownLinks: "throw" } },
  i18n: { defaultLocale: "en", locales: ["en"] },

  presets: [
    [
      "classic",
      {
        docs: {
          path: "content",
          routeBasePath: "docs",
          sidebarPath: "./sidebars.ts",
          editUrl: `${website}/edit/main/`,
        },
        blog: {
          path: "blog",
          routeBasePath: "blog",
          blogTitle: "SSDiskDB Blog: Disk Caching and Key-Value Storage",
          blogDescription: "Technical articles about SSDiskDB: persistent disk-based caching, TTLs, sorted sets, backups, transactions and moving from Redis, with tested code.",
          blogSidebarTitle: "All articles",
          blogSidebarCount: "ALL",
          postsPerPage: "ALL",
          archiveBasePath: null,
          showReadingTime: true,
          authorsMapPath: "authors.yml",
          tags: "tags.yml",
          onInlineTags: "throw",
          onInlineAuthors: "throw",
          onUntruncatedBlogPosts: "throw",
          editUrl: `${website}/edit/main/`,
          feedOptions: { type: ["rss", "atom"], title: "SSDiskDB Blog", copyright: "SSDiskDB contributors, Apache-2.0" },
        },
        theme: { customCss: "./src/css/custom.css" },
        sitemap: {
          changefreq: null,
          priority: null,
          ignorePatterns: ["/search/**", "/blog/tags/**", "/blog/authors/**"],
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    "@docusaurus/theme-mermaid",
    [
      "@easyops-cn/docusaurus-search-local",
      {
        hashed: true,
        docsRouteBasePath: "/docs",
        docsDir: "content",
        blogRouteBasePath: "/blog",
        blogDir: "blog",
        indexPages: true,
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
  ],

  plugins: [structuredDataPlugin],

  headTags: [
    { tagName: "script", attributes: { type: "application/ld+json" }, innerHTML: JSON.stringify(structuredData) },
    { tagName: "link", attributes: { rel: "apple-touch-icon", sizes: "180x180", href: "/images/apple-touch-icon.png" } },
    { tagName: "link", attributes: { rel: "alternate", type: "text/plain", href: "/llms.txt", title: "SSDiskDB summary for language models" } },
    { tagName: "link", attributes: { rel: "manifest", href: "/images/site.webmanifest" } },
  ],

  themeConfig: {
    image: "images/og-image.png",
    colorMode: { respectPrefersColorScheme: true },
    docs: { sidebar: { hideable: true } },
    mermaid: { options: { flowchart: { useMaxWidth: false }, sequence: { useMaxWidth: false }, state: { useMaxWidth: false } } },
    tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
    navbar: {
      title: "SSDiskDB",
      logo: { alt: "SSDiskDB logo", src: "images/logo-64.png", width: 32, height: 32 },
      items: [
        { to: "/docs/", label: "Docs", position: "left" },
        { to: "/features/", label: "Features", position: "left", activeBaseRegex: "^/features/" },
        {
          type: "dropdown",
          label: "Languages",
          position: "left",
          to: "/languages/",
          items: [
            { to: "/nodejs/", label: "Node.js" },
            { to: "/bun/", label: "Bun" },
            { to: "/deno/", label: "Deno" },
            { to: "/python/", label: "Python" },
            { to: "/go/", label: "Go" },
            { to: "/docs/sdks/rust/", label: "Rust" },
            { to: "/docs/sdks/java/", label: "Java" },
            { to: "/docs/resp/", label: "Redis libraries" },
            { to: "/docs/rest-api/", label: "Any language (HTTP)" },
          ],
        },
        { to: "/docs/ai/overview/", label: "AI", position: "left", activeBaseRegex: "^/docs/ai/.+" },
        { to: "/ssdiskdb-vs-redis/", label: "vs Redis", position: "left" },
        { to: "/performance/", label: "Performance", position: "left" },
        { to: "/blog/", label: "Blog", position: "left" },
        { href: source, label: "GitHub", position: "right" },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Product",
          items: [
            { label: "Features", to: "/features/" },
            { label: "Architecture", to: "/architecture/" },
            { label: "Performance", to: "/performance/" },
            { label: "SSDiskDB vs Redis", to: "/ssdiskdb-vs-redis/" },
          ],
        },
        {
          title: "Use it",
          items: [
            { label: "Install", to: "/install/" },
            { label: "Languages", to: "/languages/" },
            { label: "Documentation", to: "/docs/" },
            { label: "AI applications", to: "/docs/ai/overview/" },
            { label: "For coding agents", to: "/ai/" },
            { label: "API reference", to: "/docs/api/" },
            { label: "JavaScript docs", href: "https://ssdiskdb.js.org/" },
            { label: "Blog", to: "/blog/" },
          ],
        },
        {
          title: "Project",
          items: [
            { label: "Roadmap", to: "/roadmap/" },
            { label: "Community", to: "/community/" },
            { label: "Source code", href: source },
            { label: "Apache-2.0 license", href: `${source}/blob/main/LICENSE` },
          ],
        },
      ],
      copyright: "SSDiskDB is open source under the Apache-2.0 license. Redis is a trademark of Redis Ltd.; SSDiskDB is not affiliated with it.",
    },
    prism: { theme: prismThemes.github, darkTheme: prismThemes.dracula, additionalLanguages: ["bash", "powershell", "yaml", "json", "protobuf", "java"] },
  } satisfies Preset.ThemeConfig,
};

export default config;
