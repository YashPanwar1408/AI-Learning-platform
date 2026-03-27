# AI Learning Platform — Backend (Server)

This folder contains the **Node.js + Express** backend for the AI Learning Platform (a **MERN stack** application).

---

## Overview

The backend exposes a REST API for:

- Authentication (JWT)
- Document upload + processing (PDF extraction)
- AI services (chat/insights/generation)
- Quizzes + attempts
- Flashcards + review
- Analytics (aggregations + metrics)
- Progress tracking
- Courses

Entry point: `server.js`

---

## Tech stack

- Node.js
- Express
- MongoDB + Mongoose
- JWT (jsonwebtoken)
- bcryptjs (password hashing)
- multer (file uploads)
- pdf-parse (PDF text extraction)
- cloudinary (optional: media/file storage)
- socket.io (real-time capabilities)
- dotenv (env loading)

---

## Project structure

- `server.js` — Express app + route wiring + error handling
- `config/`
  - `db.js` — DB connection helper
  - `cloudinary.js` — Cloudinary configuration
- `routes/` — Express route definitions
- `controllers/` — Request handlers
- `models/` — Mongoose models
- `services/` — Core logic (AI, document text, analytics, spaced repetition, sampling)
- `middleware/` — auth middleware and other middleware
- `utils/` — helpers (caching, etc.)

---

## Environment variables

The server loads env vars from `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://...
JWT_SECRET=replace_with_a_long_random_secret

# Optional (Cloudinary)
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...

# Optional (AI provider)
AI_API_KEY=...
```

Notes:

- `PORT` defaults to `5000` if not provided.
- `MONGO_URI` must point to a valid MongoDB database.

---

## Install & run

### Install dependencies

```bash
npm install
```

### Run in development

```bash
npm run dev
```

### Run in production

```bash
npm start
```

---

## API base & routes

Default base URL (dev): `http://localhost:5000`

Health:

- `GET /api/health`

Routes mounted in `server.js`:

- `/api/auth` — auth routes
- `/api/documents` — documents routes
- `/api/chat` — chat routes
- `/api/quiz` — quiz routes
- `/api/flashcards` — flashcards routes
- `/api/analytics` — analytics routes
- `/api/progress` — progress routes
- `/api/ai` — AI routes
- `/api/courses` — course routes

To see exact endpoints and payloads:

- Check `routes/*.routes.js`
- Check paired files in `controllers/*.controller.js`

---

## Error handling

The server includes a global error handler that:

- Returns `400` for invalid JSON bodies
- Returns `400` for non-PDF uploads (when enforced)
- Returns `413` for file-size limit errors
- Returns `500` for unexpected errors

---

## Database

MongoDB is accessed via Mongoose models in `models/`.

Typical collections include (names may vary by model):

- users
- documents
- chats
- quizzes / quiz attempts
- flashcards
- analytics
- progress
- courses

---

## Deployment notes

- Use MongoDB Atlas for managed MongoDB.
- Set environment variables on your hosting provider.
- Consider placing the API behind a reverse proxy (Nginx) if serving both client and server together.
- Ensure CORS configuration allows your client origin (especially if frontend is deployed separately).
