---
title: "Roadmap"
description: "What is finished in SSDiskDB, what comes with version 1.0, and what is planned after it: clusters, better backups and a larger command line."
---

# Roadmap

There are no dates here: a version is released when its checks pass. The detailed plan and progress are [public](https://github.com/manojgowdain/ssdiskdb/blob/main/project-phases/STATUS.md).

## Now: the 1.0 release

The engine, dashboard, command line and clients are built, and test releases pass on Linux, macOS and Windows. What is left is the release itself, with the Rust and Java clients.

## After 1.0

**Clusters**

- 3 or 5 equal servers, so one can fail without stopping your application
- Servers find each other, and one dashboard manages them all

**Better backups**

- Several destinations, and keeping backups by age
- Restore to a chosen moment
- A warning when a backup fails or cannot be restored

**A larger command line**

- Read and change every data type
- An interactive shell and a live view of the server

**Faster large collections**

- A new way to store lists and sets, so that large ones change quickly

**AI features**

- Official adapters for AI frameworks, an MCP server, vector search and more: see the [AI roadmap](/docs/ai/roadmap/), with the status of each

Missing something? [Open an issue](https://github.com/manojgowdain/ssdiskdb/issues).
