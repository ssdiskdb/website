---
title: "Features"
description: "What SSDiskDB does: data types, expiry, transactions, queues, locks, Pub/Sub, a bounded memory cache, backups, security, a dashboard and a command line."
---

# Features

This page describes SSDiskDB 1.0, which is a preview. Each link opens the documentation.

## Data types

- [Strings and counters](/docs/features/strings/)
- [Hashes](/docs/features/hashes/), with an expiry for each field
- [Lists](/docs/features/lists/), [sets](/docs/features/sets/) and [sorted sets](/docs/features/sorted-sets/)
- [JSON documents](/docs/features/json/)
- [Streams](/docs/features/streams/), with consumer groups
- [Locations](/docs/features/geospatial/), [bitmaps](/docs/features/bit-operations/) and distinct counters

Every key can have [its own expiry](/docs/features/ttl-expiration/), in milliseconds.

## Ready-made building blocks

- [Job queues](/docs/features/job-queues/)
- [Locks](/docs/features/locks/)
- [Rate limits](/docs/features/rate-limiting/)
- [Pub/Sub](/docs/features/publish-subscribe/) messages
- [Transactions](/docs/features/transactions/): several changes happen together or not at all

## Storage and memory

- Data is kept on [disk](/docs/features/persistent-storage/) and survives restarts.
- A [memory cache](/docs/features/in-memory-cache/) holds the keys you read most, always within a limit.
- [Backups](/docs/features/backup-restore/) run while the server works. They can be encrypted, scheduled and copied to [S3-compatible storage](/docs/guides/backup-to-s3/).

## Ways to connect

- [Client libraries](/languages/) for Node.js, Python and Go; Rust and Java come with the 1.0 release
- [The Redis protocol](/docs/resp/), for the Redis library you already use
- [HTTP](/docs/rest-api/) and [gRPC](/docs/grpc/), for everything else

## Running it

- [Dashboard](/docs/dashboard/) in your browser
- [Command line](/docs/cli/) for your computer and your servers
- [API keys](/docs/security/authentication/) with permissions, and separate data for each application
- [TLS](/docs/security/tls/) on every protocol
- [Prometheus metrics](/docs/monitoring/) and OpenTelemetry traces

## What it does not do

- Lua scripts
- Replication or clustering; both are on the [roadmap](/roadmap/)

See [all limitations](/docs/architecture/limitations/).
