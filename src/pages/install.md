---
title: "Install"
description: "Run the SSDiskDB 1.0 preview with Docker, create your first application, and connect to it. For production, install the released 0.5 server."
---

# Install SSDiskDB

:::caution 1.0 is a preview
Use it to try SSDiskDB, not for production data. The released server is 0.5: follow its [installation guide](https://ssdiskdb.js.org/guides/how-to-install-ssdiskdb/).
:::

## 1. Start the server

You need [Docker](https://docs.docker.com/get-docker/).

```bash
mkdir ssdiskdb && cd ssdiskdb
curl -fsSLO https://raw.githubusercontent.com/manojgowdain/ssdiskdb/main/docker/docker-compose.yml
echo "SSDISKDB_VERSION=1.0.0" > .env
docker compose up -d
```

## 2. Create your first application

```bash
docker compose exec -u ssdiskdb ssdiskdb ssdiskdb setup
```

It asks for a name for your application and a username for the dashboard. Then it prints your application's address and the dashboard password. **Both are shown only once**, so save them.

The dashboard is at `http://localhost:8970`.

## 3. Connect

```bash
npm install @manojgowdain/ssdiskdb
```

```js title="app.mjs"
import { connect } from "@manojgowdain/ssdiskdb";

const db = await connect("ssdiskdb://<api-key>@localhost:8972/my-app");
await db.set("hello", "world");
console.log(await db.get("hello")); // world
await db.close();
```

Other languages are on the [languages page](/languages/).

## If something does not work

```bash
docker compose exec -u ssdiskdb ssdiskdb ssdiskdb doctor
```

It checks the server and says how to fix what it finds.

## Next

- [Run it on a server](https://ssdiskdb.js.org/guides/install-1-0/) and manage it from your computer
- [Upgrade from 0.5](https://ssdiskdb.js.org/guides/upgrade-to-1-0/)
- [Move from Redis](https://ssdiskdb.js.org/guides/migrate-from-redis/)
