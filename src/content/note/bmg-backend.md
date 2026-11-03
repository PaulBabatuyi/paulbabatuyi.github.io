---
title: BMG Inventory API
description: An inventory system examining domain boundaries, access control, validation, persistence, and change-friendly architecture.
publishDate: "2025-10-14T11:23:00Z"
---

**Design focus:** separation of concerns, domain invariants, authorization, data ownership, maintainability

**Implementation tools:** Go, Chi, PostgreSQL, sqlx, JWT

**Source:** [BMG-Go-Backend on GitHub](https://github.com/PaulBabatuyi/BMG-Go-Backend)

## Problem

Inventory work crosses several concerns: identity, item changes, file handling, validation, and data persistence. Keeping those concerns separated makes it easier to understand and extend the API.

## Architecture and trade-offs

The design keeps transport responsibilities, domain decisions, and persistence separate. This helps localize change, although more layers also mean more interfaces to maintain. The repository separates handlers, services, repositories, domain types, and DTOs. It includes authentication and authorization, inventory endpoints, file upload handling, input validation, middleware, and PostgreSQL migrations.

## Inspect the implementation

- [Project structure and setup](https://github.com/PaulBabatuyi/BMG-Go-Backend#readme)
- [API handlers](https://github.com/PaulBabatuyi/BMG-Go-Backend/tree/main/internal/handler)
- [Service layer](https://github.com/PaulBabatuyi/BMG-Go-Backend/tree/main/internal/service)

This case study describes the repository's capabilities without treating a development project as measured production traffic.
