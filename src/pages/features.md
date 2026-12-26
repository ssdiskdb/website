---
title: "Features"
description: "What SSDiskDB does: data types, expiry, transactions, queues, locks, Pub/Sub, a bounded memory cache, backups, security, a dashboard and a command line."
---

# Features

This page describes SSDiskDB 1.0, which is a preview. Each link opens the documentation.

## Data types

- [Strings and counters](https://ssdiskdb.js.org/features/strings/)
- [Hashes](https://ssdiskdb.js.org/features/hashes/), with an expiry for each field
- [Lists](https://ssdiskdb.js.org/features/lists/), [sets](https://ssdiskdb.js.org/features/sets/) and [sorted sets](https://ssdiskdb.js.org/features/sorted-sets/)
- [JSON documents](https://ssdiskdb.js.org/features/json/)
- [Streams](https://ssdiskdb.js.org/features/streams/), with consumer groups
- [Locations](https://ssdiskdb.js.org/features/geospatial/), [bitmaps](https://ssdiskdb.js.org/features/bit-operations/) and distinct counters

Every key can have [its own expiry](https://ssdiskdb.js.org/features/ttl-expiration/), in milliseconds.

## Ready-made building blocks

- [Job queues](https://ssdiskdb.js.org/features/job-queues/)
- [Locks](https://ssdiskdb.js.org/features/locks/)
- [Rate limits](https://ssdiskdb.js.org/features/rate-limiting/)
- [Pub/Sub](https://ssdiskdb.js.org/features/publish-subscribe/) messages
- [Transactions](https://ssdiskdb.js.org/features/transactions/): several changes happen together or not at all

## Storage and memory

- Data is kept on [disk](https://ssdiskdb.js.org/features/persistent-storage/) and survives restarts.
- A [memory cache](https://ssdiskdb.js.org/features/in-memory-cache/) holds the keys you read most, always within a limit.
- [Backups](https://ssdiskdb.js.org/features/backup-restore/) run while the server works. They can be encrypted, scheduled and copied to [S3-compatible storage](https://ssdiskdb.js.org/guides/backup-to-s3/).

## Ways to connect

- [Client libraries](/languages/) for Node.js, Python and Go; Rust and Java come with the 1.0 release
- [The Redis protocol](https://ssdiskdb.js.org/resp/), for the Redis library you already use
- [HTTP](https://ssdiskdb.js.org/rest-api/) and [gRPC](https://ssdiskdb.js.org/grpc/), for everything else

## Running it

- [Dashboard](https://ssdiskdb.js.org/dashboard/) in your browser
- [Command line](https://ssdiskdb.js.org/cli/) for your computer and your servers
- [API keys](https://ssdiskdb.js.org/security/authentication/) with permissions, and separate data for each application
- [TLS](https://ssdiskdb.js.org/security/tls/) on every protocol
- [Prometheus metrics](https://ssdiskdb.js.org/monitoring/) and OpenTelemetry traces

## What it does not do

- Lua scripts
- Replication or clustering; both are on the [roadmap](/roadmap/)

See [all limitations](https://ssdiskdb.js.org/architecture/limitations/).
