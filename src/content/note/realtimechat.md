---
title: RealTimeChat-gRPC
description: An exploration of bidirectional communication, session lifecycle, message delivery, and persistence.
publishDate: "2025-11-14T11:23:00Z"
---

**Design focus:** bidirectional streams, connection lifecycle, delivery semantics, persistence

**Implementation tools:** Go, gRPC, Protocol Buffers, MongoDB

**Source:** [RealTimeChat-gRPC on GitHub](https://github.com/PaulBabatuyi/reaTimeChat-gRPC)

## Problem

A chat service needs to exchange messages in both directions while retaining conversation data and identifying the participants in each exchange.

## Architecture and trade-offs

This project explores what a long-lived communication channel changes about application state, delivery and failure handling. It uses a bidirectional gRPC stream for one-to-one messaging, with MongoDB as a persistence layer. The project is an opportunity to work through stream lifecycle, message delivery, and separation of transport and data concerns.

## Inspect the implementation

The [repository](https://github.com/PaulBabatuyi/reaTimeChat-gRPC) is the source of truth for its current code and setup. I have not attached throughput or deployment claims to this case study.
