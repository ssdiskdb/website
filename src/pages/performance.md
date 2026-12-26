---
title: "Performance"
description: "Measured speed of the SSDiskDB 1.0 preview on a laptop: reads, writes and memory compared with version 0.5 on Windows and Linux, and what was slower."
---

# Performance

Requests a second over the Redis protocol, with 64 connections:

| Request | Windows, 0.5 | Windows, 1.0 | Linux, 0.5 | Linux, 1.0 |
| --- | ---: | ---: | ---: | ---: |
| Read a key that is read often | 15,633 | 47,576 | 12,108 | 55,925 |
| Read from a large folder | 14,887 | 32,135 | 11,655 | 42,479 |
| Write | 12,386 | 35,230 | 10,735 | 23,652 |
| Read 10 keys at once | 7,404 | 15,191 | 5,940 | 26,250 |
| Mixed reads and writes | 12,583 | 34,853 | 10,365 | 49,121 |

![Requests a second of SSDiskDB 0.5 and 1.0 on Linux, Redis protocol, 64 connections](/images/benchmarks/linux.svg)

Memory right after the start: 62 MiB for 0.5 and 10 MiB for 1.0 on Windows.

## What was slower

- Reading 100 keys at once over the Redis protocol on Windows, with 1 and 8 connections: 0.83 times the speed of 0.5.
- The slowest 1% of requests that write 100 keys at once, with 64 connections: 523 ms instead of 136 ms on Windows, and 614 ms instead of 115 ms on Linux.

## How it was measured

An Intel i5-8265U laptop with 4 cores, 16 GB of RAM and an SSD, in normal use, in December 2026. The Linux numbers come from a Docker container on the same laptop, and the program that sent the requests shared its processor. Each number is the median of three runs, and every answer was checked.

Your server will give other numbers. The [full results](https://ssdiskdb.js.org/architecture/benchmarks/) have every request, the response times and the commands to run it yourself.
