# System Architecture

## Overview

The Intelligent Cloud Application Catalog System follows a classic **3-tier architecture**:

```
┌──────────────────────────────────────────┐
│              PRESENTATION LAYER          │
│         frontend/index.html              │
│   HTML5 · CSS3 · Vanilla JavaScript      │
│   - Dashboard, Catalog, Analytics, Recs  │
└─────────────────┬────────────────────────┘
                  │ HTTP / REST
┌─────────────────▼────────────────────────┐
│               API LAYER                  │
│          backend/server.js               │
│         Node.js + Express.js             │
│   - CRUD endpoints  (/api/apps)          │
│   - Analytics       (/api/analytics)     │
│   - Recommendations (/api/recommendations│
│   - Health check    (/api/health)        │
└─────────────────┬────────────────────────┘
                  │
┌─────────────────▼────────────────────────┐
│               DATA LAYER                 │
│       In-memory array (default)          │
│     → Swap with PostgreSQL / MongoDB     │
└──────────────────────────────────────────┘
```

## Component Breakdown

### Frontend (`frontend/`)
- **index.html** — Single-page application with 4 views (Dashboard, Catalog, Analytics, Recommendations). No build step needed.
- **api.js** — Optional ES module client for connecting to the live backend instead of in-memory data.

### Backend (`backend/`)
- **server.js** — Express REST API with full CRUD, analytics aggregation, and recommendation engine.
- **server.test.js** — Jest + Supertest unit tests covering all endpoints.

## Data Models

### Application
```json
{
  "id": "uuid",
  "name": "string",
  "version": "semver string",
  "desc": "string",
  "category": "Compute | Storage | Database | Networking | Security | Analytics | DevOps | AI/ML | Monitoring",
  "status": "active | beta | deprecated",
  "tags": ["string"],
  "deps": ["string"],
  "usage": 0,
  "changelog": [{ "v": "string", "date": "YYYY-MM-DD", "note": "string" }],
  "addedAt": "timestamp"
}
```

## Recommendation Engine

The recommendation engine uses a **role-based collaborative filtering** approach:

| Role | Preferred Categories |
|------|---------------------|
| Developer | Database, DevOps, AI/ML, Compute |
| DevOps Engineer | DevOps, Monitoring, Networking, Compute |
| Data Analyst | Analytics, Database, AI/ML, Storage |
| Admin | Security, Monitoring, Networking, Storage |

Apps are then ranked by usage percentage within those categories.
