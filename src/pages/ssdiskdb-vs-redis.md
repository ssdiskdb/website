---
title: "SSDiskDB vs Redis"
description: "How SSDiskDB and Redis differ: where data lives, memory, persistence, commands, clustering and licence, and when each one is the better choice."
---

# SSDiskDB vs Redis

Redis keeps all of your data in memory. SSDiskDB keeps it on SSD and uses memory for the keys you read most. That one difference decides which of them fits.

| | Redis | SSDiskDB 1.0 (preview) |
| --- | --- | --- |
| Data lives in | RAM | SSD or NVMe |
| Data larger than RAM | Needs more RAM, or drops keys | Normal |
| Persistence | Snapshots or a log that you configure | Built in |
| Key that is not in memory | Not applicable | Read from disk |
| Redis commands | All | [Most](https://ssdiskdb.js.org/resp/#commands) |
| Lua scripts | Yes | No |
| Replication and clustering | Yes | Not yet |
| Dashboard | Separate product | Included |
| Licence | RSALv2, SSPLv1 or AGPLv3 (Redis 8) | Apache-2.0 |

We have not measured the two against each other on equal hardware, so we do not say that SSDiskDB is faster.

## Choose SSDiskDB when

- your data is larger than the RAM you want to pay for;
- it must survive a restart;
- one server is enough.

## Choose Redis when

- every key must be read at memory speed;
- you use Lua scripts, or a library built on them such as BullMQ;
- you need replicas or a cluster.

## Moving from Redis

Your Redis library stays. A migration tool lists the commands your application sends that SSDiskDB does not have, then copies your data with its expiry times and checks the copy. Follow the [migration guide](https://ssdiskdb.js.org/guides/migrate-from-redis/).
