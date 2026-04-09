# ☁️ Intelligent Cloud Application Catalog System

> A hackathon project built to solve the problem of fragmented cloud application management in enterprise environments.

---

## 📋 Problem Statement

Organizations maintain multiple cloud applications but struggle to track versions, dependencies, and usage patterns. A centralized system is required to manage applications intelligently and recommend suitable options.

---

## ✅ Features

| Feature | Status |
|---|---|
| Add / Edit / Delete applications | ✅ Done |
| Track versions & dependencies | ✅ Done |
| Search, filtering & tagging | ✅ Done |
| Usage analytics dashboard | ✅ Done |
| Role-based recommendations | ✅ Done |
| Version changelog history | ✅ Done |

---

## 🗂 Project Structure

```
intelligent-cloud-application-catalog/
├── frontend/
│   ├── index.html          # Main UI (standalone, no build needed)
│   └── api.js              # API client (for backend integration)
├── backend/
│   ├── server.js           # Express REST API
│   ├── server.test.js      # Jest unit tests
│   ├── package.json
│   └── .env.example
├── docs/
│   ├── API.md              # API documentation
│   └── architecture.md     # System architecture
├── package.json
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Option A — Frontend Only (Quickest)
Just open `frontend/index.html` in any browser. Everything runs in-memory, no server needed.

### Option B — With Backend

**1. Install dependencies**
```bash
cd backend
npm install
```

**2. Configure environment**
```bash
cp .env.example .env
# Edit .env if needed
```

**3. Start the server**
```bash
npm run dev      # development (with hot reload)
# or
npm start        # production
```

**4. Open the frontend**
```
Open frontend/index.html in your browser
```

The API will be available at: `http://localhost:5000/api`

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/apps` | Get all apps (supports `?search=`, `?category=`, `?status=`) |
| GET | `/api/apps/:id` | Get single app |
| POST | `/api/apps` | Create new app |
| PUT | `/api/apps/:id` | Update app |
| DELETE | `/api/apps/:id` | Delete app |
| GET | `/api/analytics` | Get usage analytics |
| GET | `/api/recommendations?role=developer` | Get role-based recommendations |
| GET | `/api/health` | Health check |

---

## 🧪 Running Tests

```bash
cd backend
npm test
```

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js, Express.js |
| Testing | Jest, Supertest |
| Data | In-memory (easily swappable to PostgreSQL/MongoDB) |

---

## 📊 Pages

- **Dashboard** — Stats overview, top apps bar chart, category donut chart, recently added
- **App Catalog** — Browse all apps, filter by category, live search
- **Analytics** — Full usage table, charts, status breakdown, dependency density
- **Recommendations** — Role-based personalized suggestions + trending apps

---

## 📸 Screenshots

> Open `frontend/index.html` in a browser to see the live UI.

---

## 📄 License

MIT
