# SSDiskDB website

The source of [ssdiskdb.manojgowda.in](https://ssdiskdb.manojgowda.in): the
product pages, the complete documentation for every language, and the blog.

- The database, its clients and tools: [manojgowdain/ssdiskdb](https://github.com/manojgowdain/ssdiskdb)
- JavaScript documentation: [ssdiskdb.js.org](https://ssdiskdb.js.org)

## Change the site

Needs Node.js 20 or newer.

```bash
npm ci
npm start          # preview at http://localhost:3000
npm run build      # build and check; fails on broken links
```

| Folder | What |
|---|---|
| `src/pages/` | product and language pages |
| `content/` | documentation, at `/docs/` |
| `blog/` | articles, at `/blog/` |

The pages in `content/api/` and `content/commands/` are generated in the main
repository; do not change them by hand. A push to `main` builds the site and publishes it on
GitHub Pages.

License: Apache-2.0
