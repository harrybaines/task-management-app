## Task Management App (TMA)

A full‑stack task management system featuring a Next.js frontend, an Express.js API, and a PostgreSQL database managed through Prisma. The project is structured as a small monorepo with `frontend` and `backend` workspaces.

### Tech Stack

- **Frontend**: Next.js (React), TypeScript, Tailwind, TanStack Query, React Hook Form, Vitest + Testing Library
- **Backend**: Node.js, Express, TypeScript, Prisma ORM, Jest + Supertest
- **Database**: PostgreSQL
- **Dev UX**: Docker (Compose), ESLint, handy npm scripts

---

## Monorepo Structure

```
TMA/
├── backend/                     # Express API (TypeScript, Prisma)
│   ├── src/
│   │   ├── app.ts              # Express app setup (helmet, CORS, routes)
│   │   ├── server.ts           # Server bootstrap
│   │   ├── controllers/        # Route handlers
│   │   ├── routes/             # API routes (mounted at /api)
│   │   ├── middleware/         # Error handling, validation
│   │   └── schemas/            # Zod request schemas
│   ├── prisma/
│   │   └── schema.prisma       # DB schema (Task model)
│   ├── docker-compose.yml      # Postgres + API compose file
│   ├── Dockerfile              # API production image
│   └── package.json            # Backend scripts
├── frontend/                   # Next.js app
│   ├── app/                    # App Router entry
│   ├── components/             # UI + task components
│   ├── lib/                    # API client, hooks, utils
│   └── package.json            # Frontend scripts
└── README.md                   # You are here
```

---

## Prerequisites

- **Node.js** 18+
- **npm** 9+
- **Docker** (optional but recommended for DB)

---

## Quick Start

### 1) Start the Frontend (UI)

```bash
cd frontend
npm install

# Configure the API URL for the UI
# frontend/.env.local
# NEXT_PUBLIC_API_URL=http://localhost:3001/api

npm run dev
# App: http://localhost:3000
```

### 2) Start Postgres (Docker) only

```bash
cd backend
# Create .env and install deps
npm run setup

# Start Postgres only (detached)
npm run docker:up

# Apply Prisma migrations and (optionally) seed data
npm run db:migrate
npm run db:seed    # optional
```

### 3) Start the API (Express in dev)

```bash
npm run dev
# API: http://localhost:3001 (health: /api/health)
```

---

## Environment Variables

### Backend (`backend/.env`)

```bash
DATABASE_URL=postgresql://taskuser:taskpass@localhost:5432/taskmanager
PORT=3001
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

### Frontend (`frontend/.env.local`)

```bash
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

---

## API Overview

Base URL in development: `http://localhost:3001/api`

- `GET /api/health` — health check
- `GET /api/tasks` — list tasks (supports sorting/filtering/pagination)
- `POST /api/tasks` — create task
- `GET /api/tasks/:id` — get a task
- `PUT /api/tasks/:id` — update a task
- `DELETE /api/tasks/:id` — delete a task

Task model fields (Prisma): `id`, `title`, `description?`, `dueDate?`, `status` (PENDING | IN_PROGRESS | COMPLETED), `createdAt`, `updatedAt`.

---

## Testing

### Backend

```bash
cd backend
npm test
```

### Frontend

```bash
cd frontend
npm run test
```

---

## Production Deployment

You can deploy the frontend and backend together or separately:

### Option A — Frontend on Vercel, Backend on a managed host

- **Frontend**: Deploy `frontend/` to Vercel. Set `NEXT_PUBLIC_API_URL` to the public URL (e.g. `https://api.example.com/api`).
- **Backend**: Deploy `backend/` to Render, Railway, Fly.io, or a container service.
  - Provision a managed Postgres (e.g., RDS, Neon, Supabase, Railway, Render Postgres) and set `DATABASE_URL`.
  - Run database migrations on deploy: `npx prisma migrate deploy`.

### Option B — Single VM/container host with reverse proxy

- Use Docker to run the API and DB on a VM (AWS EC2, GCP Compute, Azure VM) behind Nginx.
- Serve the Next.js app either:
  - As a Node server: `next build && next start`, or
  - As a static export behind a reverse proxy.
- Point the domain to the reverse proxy.
