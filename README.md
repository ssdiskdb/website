# SSDiskDB website

The source of [ssdiskdb.manojgowda.in](https://ssdiskdb.manojgowda.in): what
SSDiskDB is, its features, how it compares with Redis, installation and roadmap.

- The database, its clients and tools: [manojgowdain/ssdiskdb](https://github.com/manojgowdain/ssdiskdb)
- Documentation: [ssdiskdb.js.org](https://ssdiskdb.js.org)

## Change the site

Needs Node.js 20 or newer.

```bash
npm ci
npm start          # preview at http://localhost:3000
npm run build      # build and check; fails on broken links
```

Pages are in `src/pages/`. A push to `main` builds the site and publishes it on
GitHub Pages.

License: Apache-2.0
