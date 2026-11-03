---
title: UploadStream-gRPC
description: A file-transfer architecture exploring streaming, bounded memory, persistence, and ownership boundaries.
publishDate: "2025-12-14T11:23:00Z"
---

**Design focus:** streaming and backpressure, resource usage, ownership, storage boundaries, API contracts

**Implementation tools:** Go, gRPC, Protocol Buffers, PostgreSQL, Buf

**Source:** [UploadStream-gRPC on GitHub](https://github.com/PaulBabatuyi/UploadStream-gRPC)

## Problem

Large files should move through a service without requiring the client or server to hold an entire transfer in memory. File metadata also needs to remain queryable separately from the file bytes.

## Architecture and trade-offs

The central decision is to move content in chunks rather than requiring entire files to fit in memory. The service uses client-streaming uploads and server-streaming downloads. The example client sends file data in chunks; the server stores file content through a storage interface and keeps metadata in PostgreSQL. Protocol Buffer definitions specify the API, while Buf supports schema tooling.

The repository includes user-scoped file listings, pagination, soft deletion, input validation, migrations, and a sample client.

## Evidence and limits

The repository documents the stream contracts and implementation paths. A bounded-memory design does not, on its own, prove measured memory use or throughput; those need repeatable benchmarks.

## Inspect the implementation

- [API schema](https://github.com/PaulBabatuyi/UploadStream-gRPC/tree/main/fileservice/v1)
- [Service and storage code](https://github.com/PaulBabatuyi/UploadStream-gRPC/tree/main/internal)
- [Setup and run instructions](https://github.com/PaulBabatuyi/UploadStream-gRPC#readme)

This page describes the implementation. It does not claim measured traffic or a production deployment.
