---
title: "Languages"
description: "Use SSDiskDB from Node.js, Bun, Deno, Python and Go with an official client, or from any other language with a Redis library, HTTP or gRPC."
---

# Languages

## Official clients

| Language | Install | Documentation |
| --- | --- | --- |
| Node.js and Bun | `npm install @manojgowdain/ssdiskdb` | [Node.js](/nodejs/), [Bun](/bun/) |
| Deno | `deno add jsr:@manojgowdain/ssdiskdb` | [Deno](/deno/) |
| Python 3.9+ | `pip install ssdiskdb` | [Python](/python/) |
| Go 1.23+ | `go get github.com/manojgowdain/ssdiskdb-go` | [Go](/go/) |
| Rust | not published yet; comes with 1.0 | [Rust](/docs/sdks/rust/) |
| Java | not published yet; comes with 1.0 | [Java](/docs/sdks/java/) |

These clients connect to a [running server](/install/) with one address:

```text
ssdiskdb://<api-key>@<host>:8972/<server-id>
```

## Every other language

- **A Redis library.** .NET, PHP, Ruby and most other languages have one. It connects over the [Redis protocol](/docs/resp/).
- **HTTP.** Any HTTP library works with the [HTTP API](/docs/rest-api/).
- **gRPC.** Generate a client from the [proto file](/docs/grpc/).
