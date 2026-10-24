---
title: RealTimeChat-gRPC
description: An exploration of bidirectional gRPC streaming for one-to-one messaging and persistent chat data.
publishDate: "2025-11-14T11:23:00Z"
---

**Stack:** Go, gRPC, Protocol Buffers, MongoDB

**Source:** [RealTimeChat-gRPC on GitHub](https://github.com/PaulBabatuyi/reaTimeChat-gRPC)

## Problem

A chat service needs to exchange messages in both directions while retaining conversation data and identifying the participants in each exchange.

## Approach

This project explores a bidirectional gRPC stream for one-to-one messaging, with MongoDB as a persistence layer. The project is an opportunity to work through stream lifecycle, message delivery, and separation of transport and data concerns.

## Inspect the implementation

The [repository](https://github.com/PaulBabatuyi/reaTimeChat-gRPC) is the source of truth for its current code and setup. I have not attached throughput or deployment claims to this case study.
