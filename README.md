# AI Learning Platform (MERN)

A full‑stack **AI-assisted learning platform** built on the **MERN stack** (MongoDB, Express, React, Node.js) that helps learners turn documents/notes into an interactive study workflow: chat, quizzes, flashcards, analytics, and progress tracking.

![AI Learning Platform Dashboard](client/src/assets/hero.png)

> Repo structure:
> - `client/` — React + TypeScript + Vite frontend
> - `server/` — Node.js + Express + MongoDB backend

---

## Features

- **Authentication**: register/login with JWT-based auth.
- **Documents workspace**: upload PDFs and work with extracted content.
- **AI chat**: chat endpoints for learning support and Q&A.
- **Quizzes**: generate/attempt quizzes; stores quiz attempts.
- **Flashcards**: review flow for spaced practice.
- **Analytics dashboard**: charts + metrics derived from learning activity.
- **Progress tracking**: endpoints and UI to track learning progress.
- **Courses**: course endpoints and pages for structured learning content.

---

## Tech Stack (MERN + supporting tools)

**Frontend (client)**
- React 19 + TypeScript
- Vite
- Tailwind CSS
- Recharts (analytics charts)
- Framer Motion (page transitions)
- Axios (API client)
- KaTeX + Markdown tooling (math + markdown rendering)
- lucide-react (icons)

**Backend (server)**
- Node.js + Express
- MongoDB + Mongoose
- JWT (authentication)
- Multer (uploads)
- pdf-parse (PDF text extraction)
- Cloudinary (media/file storage integration)
- Socket.IO (real-time capabilities)

---

## Getting Started (Local Development)

### 1) Prerequisites

- Node.js (LTS recommended)
- MongoDB (local instance or MongoDB Atlas)

### 2) Install dependencies

Frontend:

```bash
cd client
npm install
```

Backend:

```bash
cd server
npm install
```

### 3) Configure environment variables

Backend uses a `server/.env` file (loaded explicitly by the server).

Create `server/.env` with at least:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=replace_with_a_long_random_secret

# Optional (if you use Cloudinary uploads)
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...

# Optional (if AI services require a key)
AI_API_KEY=...
```

Frontend can optionally use `VITE_API_URL`:

```env
VITE_API_URL=http://localhost:5000
```

If `VITE_API_URL` is not set, the frontend defaults to:
- **Dev**: `http(s)://<hostname>:5000`
- **Prod**: same origin

### 4) Run the app

Backend:

```bash
cd server
npm run dev
```

Frontend:

```bash
cd client
npm run dev
```

Open the frontend URL printed by Vite (typically `http://localhost:5173`).

---

## API Overview

Base URL (dev default): `http://localhost:5000`

- `GET /api/health` — health check
- `POST /api/auth/*` — auth routes
- `POST /api/documents/*` — document upload + processing
- `POST /api/chat/*` — chat endpoints
- `POST /api/quiz/*` — quiz endpoints (attempts, submit)
- `POST /api/flashcards/*` — flashcards endpoints (review)
- `GET /api/analytics` — analytics data
- `GET /api/progress/*` — progress endpoints
- `POST /api/ai/*` — AI endpoints
- `GET /api/courses/*` — course endpoints

Exact request/response shapes are implemented in `server/routes/*` and `server/controllers/*`.

---

## Deployment Notes

- Frontend is a static build (`client/dist`) served separately (e.g., Vercel/Netlify) or behind a reverse proxy.
- Backend is a Node service (e.g., Render/Railway/Fly.io) connected to MongoDB Atlas.
- In production, set `VITE_API_URL` to your deployed backend URL (or serve the API from the same origin).

---

## Scripts

**Frontend** (in `client/`):
- `npm run dev`
- `npm run build`
- `npm run preview`

**Backend** (in `server/`):
- `npm run dev` (nodemon)
- `npm start`

---

## License

Add a license if you intend to open-source this project.
