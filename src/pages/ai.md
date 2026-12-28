---
title: "Persistent Memory for AI Apps, and Coding Agent Setup"
description: "SSDiskDB is disk-backed memory, caching and state for AI applications and agents. Let Claude Code, Cursor or Copilot install and use it with this guide."
---

# SSDiskDB — Persistent Memory Infrastructure for AI Applications

SSDiskDB is an open-source, disk-backed database designed to provide persistent memory, caching and operational state management for AI applications, large language models and autonomous agents.

| You want to | Go to |
| --- | --- |
| **Build an AI application** with memory, caching, agents or RAG | [AI applications](/docs/ai/overview/): use cases, diagrams and tested code |
| **Let a coding agent install and use SSDiskDB** in your project | [Set it up with a coding agent](#setup), below |

Popular: [LLM response caching](/docs/ai/caching/responses/), [conversation history](/docs/ai/memory/conversation-history/), [agent checkpoints](/docs/ai/agents/checkpointing/), [RAG](/docs/ai/examples/rag-application/), [LangChain](/docs/ai/integrations/langchain/) and [LangGraph](/docs/ai/integrations/langgraph/).

## Set it up with a coding agent {#setup}

Copy this into Claude Code, Cursor, Copilot or another coding agent:

```text
Read https://ssdiskdb.manojgowda.in/ai/ and add SSDiskDB to this project.
```

To have your agent remember it, put these lines in `CLAUDE.md`, `AGENTS.md`, `.cursor/rules/ssdiskdb.mdc` or `.github/copilot-instructions.md`:

```markdown
## SSDiskDB
- Before you write code that uses SSDiskDB, read https://ssdiskdb.manojgowda.in/ai/
- The address is in the environment variable SSDISKDB_URL. Never print or commit it.
- Expiry times are in milliseconds.
```

**The rest of this page is for the agent.** If the project is an AI application, also read [AI applications](/docs/ai/overview/) and the [rules for keys and private data](/docs/ai/keys-and-data/).

## What it is {#what}

SSDiskDB is an open-source key-value database that keeps its data on disk. Use it for caches, sessions, counters, rate limits, leaderboards and queues that must survive a restart. It runs on **one server**: it has no replication and no SQL.

Your application uses a **client library**, and the client connects to a **server**. You need both.

| Part | Version to use |
| --- | --- |
| Server | **0.5**, the released one. [1.0](/docs/ssdiskdb-1-0/) is a preview: use it only if the user asks |
| Clients for JavaScript, Python and Go | **1.0.0**. They work with both servers |
| Clients for Rust and Java | Not published yet. Use [HTTP](#http) or a Redis library |

## 1. Install the server {#server}

First check if there already is one: `curl -fsS http://localhost:8971/health` answers `"status":"ok"`. If so, go to step 2.

The installer changes the user's computer: it adds a background service, and Node.js if it is missing. **Ask the user before you run it.**

```bash
# Linux, macOS, or Git Bash on Windows
curl -fsSL https://ssdiskdb.js.org/install.sh | bash
```

```powershell
# Windows PowerShell
irm https://ssdiskdb.js.org/install.ps1 | iex
```

To try it without installing a service (needs Node.js 20.19 or newer). In a JavaScript project, run this in **another folder**, because the client package has the same name:

```bash
npm install @manojgowdain/ssdiskdb@0.5
npx ssdiskdb start --path ./data --host 127.0.0.1
```

Always write `@0.5` here. Without it npm installs 1.0, which has no server and no `ssdiskdb` command.

| Port | For |
| --- | --- |
| 8972 | Client libraries (gRPC) |
| 8971 | Dashboard and HTTP |
| 6379 | Redis libraries (only with the background service, or `--resp-port 6379`) |

## 2. Allow the application {#allow}

```bash
ssdiskdb server add my-app
```

If you started it with `npx`, run `npx ssdiskdb server add my-app --path ./data` in the same folder.

It prints an API key. `my-app` is the **server ID**: each one sees only its own keys, so use one for each application. Put the address in the project's `.env`, and make sure git ignores that file:

```bash
SSDISKDB_URL=ssdiskdb://<api-key>@localhost:8972/my-app
```

## 3. Connect {#connect}

Connect **once** when the program starts, and share the connection.

### JavaScript and TypeScript {#javascript}

```bash
npm install @manojgowdain/ssdiskdb          # or: bun add @manojgowdain/ssdiskdb
deno add jsr:@manojgowdain/ssdiskdb         # Deno
```

```js
import { connect } from "@manojgowdain/ssdiskdb";

export const db = await connect(process.env.SSDISKDB_URL);

await db.set("user:1", { name: "Asha" }, { ttl: 60_000 });
await db.get("user:1"); // { name: "Asha" }
await db.get("nobody"); // undefined
await db.close();       // when the program ends
```

[JavaScript documentation](https://ssdiskdb.js.org/), with Express, Fastify, Next.js, NestJS and Hono.

### Python {#python}

```bash
pip install ssdiskdb
```

```python
import os
import ssdiskdb

db = ssdiskdb.connect(os.environ["SSDISKDB_URL"])

db.set("user:1", {"name": "Asha"}, ttl_ms=60_000)
db.get("user:1")  # {'name': 'Asha'}
db.get("nobody")  # None
db.close()
```

[Python client](/docs/sdks/python/), also for asyncio.

### Go {#go}

```bash
go get github.com/manojgowdain/ssdiskdb-go@latest
```

```go
package main

import (
	"context"
	"errors"
	"fmt"
	"log"
	"os"
	"time"

	ssdiskdb "github.com/manojgowdain/ssdiskdb-go"
)

type User struct {
	Name string `json:"name"`
}

func main() {
	ctx := context.Background()
	db, err := ssdiskdb.Connect(ctx, os.Getenv("SSDISKDB_URL"))
	if err != nil {
		log.Fatal(err)
	}
	defer db.Close()

	if _, err := db.Set(ctx, "user:1", User{Name: "Asha"}, ssdiskdb.TTL(time.Minute)); err != nil {
		log.Fatal(err)
	}
	user, err := ssdiskdb.GetAs[User](ctx, db, "user:1")
	if errors.Is(err, ssdiskdb.ErrNotFound) {
		fmt.Println("no such user")
	} else if err != nil {
		log.Fatal(err)
	} else {
		fmt.Println(user.Name)
	}
}
```

[Go client](/docs/sdks/go/).

### Any other language, with HTTP {#http}

`POST /v1/<operation>` takes a JSON array of arguments and answers `{"result": …}`:

```bash
curl -u "my-app:$API_KEY" http://localhost:8971/v1/set -d '["user:1", {"name": "Asha"}, {"ttl": 60000}]'
curl -u "my-app:$API_KEY" http://localhost:8971/v1/get -d '["user:1"]'
```

[HTTP API](/docs/rest-api/).

### Code that already uses Redis {#redis}

Keep the Redis library and change only the address:

```text
redis://my-app:<api-key>@localhost:6379
```

Lua scripts do not work, and so neither does BullMQ. Check the [list of commands](/docs/resp/) first.

## Which operation to use {#operations}

The names are the same everywhere; Go writes them as `HSet` or `ZRevRange`.

| To | Use |
| --- | --- |
| Cache a value | `get`; if missing, load it and `set` it with an expiry; `del` it when the original changes |
| Count | `incr`, `incrby` |
| Store the fields of one thing | `hset`, `hget`, `hgetall`, `hincrby` |
| Make a ranking | `zset`, `zincrby`, `zrevrange` |
| Keep a list or a set | `rpush`, `lpop`, `lrange`; `sadd`, `sismember`, `smembers` |
| Change several keys together, or only if unchanged | `atomic`, `cas` |
| Read or write many keys | `mget`, `mset` |
| Go through keys | `scan` with a `prefix` and a `limit` |

Every operation, with its arguments and answers: [API reference](/docs/api/). Complete programs: [how-to recipes](/docs/how-to/).

## Rules {#rules}

1. **Expiry is in milliseconds.** One minute is `60_000`.
2. **A missing key is not an error** in JavaScript (`undefined`) and Python (`None`). In Go it is `ErrNotFound`.
3. **Store JSON values or bytes.** A JavaScript `Date` comes back as a string.
4. **Connect once.** Connecting for every request is much slower than the request.
5. **Use `atomic` or `cas`, not `multi` and `exec`.** The clients cannot run those.
6. **Do not call `keys` or `getAllKeys` in production.** They read everything. Use `scan`.
7. **`rateLimit` does not work with server 0.5.0**: it answers "Unknown operation". Count with `incr` and `expire` instead.
8. **Never open the database folder from a second program**, and never copy or edit its files. Use the server.
9. **Never print, log or commit the API key.** Do not put it in code that runs in a browser.
10. **Do not open ports 8971, 8972 or 6379 to the internet** without [TLS](/docs/security/tls/).
11. **Ask the user before `flush` or `flushall`.** They delete all of the application's keys.

## Check your work {#check}

Write a key, read it back, and tell the user what you ran and what it printed. If it fails:

| Error | Do this |
| --- | --- |
| Cannot connect | Is the server running? Clients use port **8972**, not 8971 |
| "This server ID and API key are not allowed" | Run `ssdiskdb server add` again on the same database folder, and use the new key |
| `ssdiskdb`: command not found | Use `npx ssdiskdb` in the folder where you installed `@0.5` |
| "Unknown operation" | The server is older than the client. Use another operation |

More: [troubleshooting](/docs/troubleshooting/), [limits](/docs/architecture/limitations/), and an [index of every page](pathname:///llms.txt) for language models.
