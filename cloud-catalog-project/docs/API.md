# CloudCatalog API Documentation

Base URL: `http://localhost:5000/api`

---

## GET /api/apps

Returns all applications. Supports query params:
- `?search=redis` — full-text search
- `?category=Storage` — filter by category
- `?status=active` — filter by status

**Response:**
```json
{
  "success": true,
  "data": [ { "id": "...", "name": "DataSync Pro", ... } ],
  "total": 6
}
```

---

## GET /api/apps/:id

**Response:**
```json
{ "success": true, "data": { "id": "1", "name": "DataSync Pro", ... } }
```

---

## POST /api/apps

**Body:**
```json
{
  "name": "MyApp",
  "version": "1.0.0",
  "desc": "Description of the app",
  "category": "Compute",
  "status": "active",
  "tags": ["cloud", "compute"],
  "deps": ["Docker", "Kubernetes"],
  "usage": 65,
  "changelogNote": "Initial release"
}
```

**Response:** `201 Created`

---

## PUT /api/apps/:id

Same body as POST. Only changed fields are needed.

---

## DELETE /api/apps/:id

**Response:**
```json
{ "success": true, "message": "Deleted successfully" }
```

---

## GET /api/analytics

**Response:**
```json
{
  "success": true,
  "data": {
    "total": 6,
    "active": 4,
    "categories": { "Storage": 2, "Security": 1 },
    "avgUsage": 72,
    "topApps": [ ... ]
  }
}
```

---

## GET /api/recommendations?role=developer

Roles: `developer` | `devops` | `analyst` | `admin`

**Response:**
```json
{
  "success": true,
  "data": {
    "recommended": [ ... ],
    "trending": [ ... ]
  }
}
```

---

## GET /api/health

**Response:**
```json
{ "status": "OK", "uptime": 123.4, "timestamp": "2024-11-20T10:00:00.000Z" }
```
