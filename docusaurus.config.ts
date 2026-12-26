import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";
import { themes as prismThemes } from "prism-react-renderer";

const origin = "https://ssdiskdb.manojgowda.in";
const docs = "https://ssdiskdb.js.org";
const source = "https://github.com/manojgowdain/ssdiskdb";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "SSDiskDB",
      url: `${origin}/`,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Linux, macOS, Windows",
      license: "https://www.apache.org/licenses/LICENSE-2.0",
      description: "An open-source, disk-first key-value database that works with Redis clients.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      sameAs: [source, docs],
    },
    { "@type": "WebSite", name: "SSDiskDB", url: `${origin}/`, inLanguage: "en" },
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
  markdown: { format: "detect", hooks: { onBrokenMarkdownLinks: "throw" } },
  i18n: { defaultLocale: "en", locales: ["en"] },

  presets: [
    [
      "classic",
      {
        docs: false,
        blog: false,
        theme: { customCss: "./src/css/custom.css" },
        sitemap: { changefreq: null, priority: null },
      } satisfies Preset.Options,
    ],
  ],

  headTags: [
    { tagName: "script", attributes: { type: "application/ld+json" }, innerHTML: JSON.stringify(structuredData) },
    { tagName: "link", attributes: { rel: "apple-touch-icon", sizes: "180x180", href: "/images/apple-touch-icon.png" } },
    { tagName: "link", attributes: { rel: "manifest", href: "/images/site.webmanifest" } },
  ],

  themeConfig: {
    image: "images/og-image.png",
    colorMode: { respectPrefersColorScheme: true },
    navbar: {
      title: "SSDiskDB",
      logo: { alt: "SSDiskDB logo", src: "images/logo-64.png", width: 32, height: 32 },
      items: [
        { to: "/features/", label: "Features", position: "left" },
        { to: "/ssdiskdb-vs-redis/", label: "vs Redis", position: "left" },
        { to: "/performance/", label: "Performance", position: "left" },
        { to: "/languages/", label: "Languages", position: "left" },
        { to: "/roadmap/", label: "Roadmap", position: "left" },
        { href: `${docs}/blog/`, label: "Blog", position: "left" },
        { href: `${docs}/`, label: "Docs", position: "right" },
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
            { label: "Documentation", href: `${docs}/` },
            { label: "Blog", href: `${docs}/blog/` },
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
    prism: { theme: prismThemes.github, darkTheme: prismThemes.dracula, additionalLanguages: ["bash", "powershell", "yaml", "json"] },
  } satisfies Preset.ThemeConfig,
};

export default config;
