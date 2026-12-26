---
title: "Architecture"
description: "How SSDiskDB 1.0 works: a Rust server on Google LevelDB, a bounded memory cache, four ways to connect, and a separate Go dashboard and command line."
---

# Architecture

SSDiskDB 1.0 is one server program, written in Rust, on top of Google LevelDB. The dashboard and the command line are separate programs, written in Go.

```text
Your applications                         You
client libraries, Redis clients, HTTP     dashboard and command line
        |                                        |
        v                                        v
+-----------------------------------------------------------+
| ssdiskdb-server                                           |
| API keys, commands, transactions, expiry, backups         |
|                                                           |
| memory cache: the keys you read most, within a limit      |
+-----------------------------------------------------------+
| Google LevelDB, on SSD or NVMe: every key                 |
+-----------------------------------------------------------+
```

## Reading and writing

- **A read** looks in the memory cache first, then on disk.
- **A write** goes to LevelDB's log before the server answers. By default the operating system decides when that log reaches the disk; you can ask for every write to be [forced to disk](https://ssdiskdb.js.org/architecture/storage-durability/), which is slower.
- **Memory only makes it faster.** Nothing is lost when the cache is emptied.

## Applications stay apart

Each application signs in with its own API key and sees only its own keys. Administration has a separate connection that never leaves the server's machine.

## One server

SSDiskDB runs on one machine today, so its availability is that of the machine. Keep [backups](https://ssdiskdb.js.org/features/backup-restore/). Clusters are on the [roadmap](/roadmap/).

Read more: [storage and durability](https://ssdiskdb.js.org/architecture/storage-durability/), [the 1.0 design](https://ssdiskdb.js.org/ssdiskdb-1-0/), [limitations](https://ssdiskdb.js.org/architecture/limitations/).
