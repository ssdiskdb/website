import type { ReactNode } from "react";
import Link from "@docusaurus/Link";
import Layout from "@theme/Layout";
import CodeBlock from "@theme/CodeBlock";
import Heading from "@theme/Heading";
import Tabs from "@theme/Tabs";
import TabItem from "@theme/TabItem";
import ThemedImage from "@theme/ThemedImage";
import styles from "./index.module.css";

const examples = [
  {
    value: "node", label: "Node.js", language: "js",
    code: `import { connect } from "@manojgowdain/ssdiskdb";

const db = await connect(process.env.SSDISKDB_URL);

await db.set("user:1", { name: "Asha" });
await db.get("user:1");   // { name: "Asha" }

// Gone after 60 seconds
await db.set("session:9", { userId: 1 }, { ttl: 60_000 });`,
  },
  {
    value: "python", label: "Python", language: "python",
    code: `import os, ssdiskdb

with ssdiskdb.connect(os.environ["SSDISKDB_URL"]) as db:
    db.set("user:1", {"name": "Asha"})
    db.get("user:1")   # {'name': 'Asha'}

    # Gone after 60 seconds
    db.set("session:9", {"userId": 1}, ttl_ms=60_000)`,
  },
  {
    value: "redis", label: "Redis client", language: "js",
    code: `import { createClient } from "redis";

// Only the address changes
const client = createClient({ url: process.env.REDIS_URL });
await client.connect();

await client.set("user:1", "Asha", { EX: 60 });
await client.get("user:1");   // "Asha"`,
  },
];

const reasons: { title: string; text: string; to?: string }[] = [
  { title: "More data than RAM", text: "Your data lives on SSD or NVMe. RAM only holds the keys you read most, within a limit you can set." },
  { title: "Still there after a restart", text: "Data is written to disk as you go. There are no snapshots to set up before it is safe." },
  { title: "Works with Redis clients", text: "Keep the Redis library you use today and change the address. Most commands work." },
  { title: "More than keys and values", text: "Hashes, lists, sets, sorted sets, JSON, streams, job queues, locks, rate limits and Pub/Sub." },
  { title: "Memory for AI applications", text: "Conversations, cached model answers and agent checkpoints that survive a restart.", to: "/docs/ai/overview/" },
  { title: "Easy to run", text: "One server program, a dashboard in your browser, and a command line that also manages remote servers." },
  { title: "Open source", text: "Apache-2.0, developed in public, and hosted wherever you like." },
];

export default function Home(): ReactNode {
  return (
    <Layout
      title="A key-value database that lives on your SSD"
      description="SSDiskDB is an open-source key-value database that keeps data on SSD, uses RAM for the keys you read most, and works with Redis clients."
    >
      <header className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div>
            <Heading as="h1" className={styles.title}>A key-value database that lives on your SSD</Heading>
            <p className={styles.summary}>
              SSDiskDB keeps your data on disk and the keys you read most in memory. Store more than fits in RAM, and
              connect with the Redis client you already have.
            </p>
            <div className={styles.actions}>
              <Link className="button button--primary button--lg" to="/install/">Install</Link>
              <Link className="button button--secondary button--lg" to="/docs/">Documentation</Link>
            </div>
            <p className={styles.small}>
              Free and open source. Version 1.0 is a preview; the released server is 0.5.
            </p>
          </div>
          <Tabs>
            {examples.map((example) => (
              <TabItem key={example.value} value={example.value} label={example.label}>
                <CodeBlock language={example.language}>{example.code}</CodeBlock>
              </TabItem>
            ))}
          </Tabs>
        </div>
      </header>

      <main className="container">
        <section className={styles.section}>
          <Heading as="h2">Why SSDiskDB?</Heading>
          <p className={styles.lead}>
            In-memory databases need RAM for every key, even the ones nobody reads. An SSD costs far less per gigabyte
            and is fast enough for most of them.
          </p>
          <div className={styles.grid}>
            {reasons.map((reason) => (
              <article key={reason.title} className={styles.card}>
                <Heading as="h3">{reason.to ? <Link to={reason.to}>{reason.title}</Link> : reason.title}</Heading>
                <p>{reason.text}</p>
              </article>
            ))}
          </div>
          <p><Link to="/features/">See all features</Link></p>
        </section>

        <section className={styles.section}>
          <Heading as="h2">Fast on an ordinary laptop</Heading>
          <div className={styles.stats}>
            <div className={styles.stat}><strong>47,000</strong>reads a second</div>
            <div className={styles.stat}><strong>35,000</strong>writes a second</div>
            <div className={styles.stat}><strong>10 MiB</strong>of memory after the start</div>
          </div>
          <p className={styles.lead}>
            The 1.0 preview on a four-core Windows laptop, with 64 connections over the Redis protocol.{" "}
            <Link to="/performance/">See how it was measured</Link>, including what was slower.
          </p>
        </section>

        <section className={styles.section}>
          <Heading as="h2">See what is inside</Heading>
          <p className={styles.lead}>
            The dashboard shows your keys, traffic, memory and backups, and lets you add applications.
          </p>
          <ThemedImage
            className={styles.shot}
            alt="The SSDiskDB dashboard overview, with traffic, memory and storage"
            sources={{ light: "/images/overview.webp", dark: "/images/overview-dark.webp" }}
          />
        </section>

        <section className={styles.section}>
          <Heading as="h2">Is it right for you?</Heading>
          <p className={styles.lead}>
            SSDiskDB fits caches, sessions, queues and other data that has outgrown RAM, on one server. Choose Redis if
            you need Lua scripts, replication, or every key at memory speed.{" "}
            <Link to="/ssdiskdb-vs-redis/">Compare the two</Link>.
          </p>
          <div className={styles.actions}>
            <Link className="button button--primary button--lg" to="/install/">Install SSDiskDB</Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
