---
title: "Languages"
description: "Use SSDiskDB from Node.js, Bun, Deno, Python and Go with an official client, or from any other language with a Redis library, HTTP or gRPC."
---

# Languages

## Official clients

| Language | Install | Documentation |
| --- | --- | --- |
| Node.js and Bun | `npm install @manojgowdain/ssdiskdb` | [Node.js](https://ssdiskdb.js.org/nodejs/), [Bun](https://ssdiskdb.js.org/bun/) |
| Deno | `deno add jsr:@manojgowdain/ssdiskdb` | [Deno](https://ssdiskdb.js.org/deno/) |
| Python 3.9+ | `pip install ssdiskdb` | [Python](https://ssdiskdb.js.org/python/) |
| Go 1.23+ | `go get github.com/manojgowdain/ssdiskdb-go` | [Go](https://ssdiskdb.js.org/go/) |
| Rust | not published yet; comes with 1.0 | [Rust](https://ssdiskdb.js.org/sdks/rust/) |
| Java | not published yet; comes with 1.0 | [Java](https://ssdiskdb.js.org/sdks/java/) |

These clients connect to a [running server](/install/) with one address:

```text
ssdiskdb://<api-key>@<host>:8972/<server-id>
```

## Every other language

- **A Redis library.** .NET, PHP, Ruby and most other languages have one. It connects over the [Redis protocol](https://ssdiskdb.js.org/resp/).
- **HTTP.** Any HTTP library works with the [HTTP API](https://ssdiskdb.js.org/rest-api/).
- **gRPC.** Generate a client from the [proto file](https://ssdiskdb.js.org/grpc/).
