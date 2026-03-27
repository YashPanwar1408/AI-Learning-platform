# AI Learning Platform — Frontend (Client)

This folder contains the **React + TypeScript** frontend for the AI Learning Platform (part of a **MERN stack** app).

---

## Overview

The frontend provides a premium dashboard-style learning UI with:

- Documents workspace (upload + work with learning content)
- AI chat experience
- Quizzes + flashcards practice flows
- Analytics & progress visualizations
- Light/Dark theme toggle

The app talks to the backend REST API (default dev base URL: `http://localhost:5000`).

---

## Tech stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Axios (API)
- Recharts (charts)
- Framer Motion (transitions)
- KaTeX + Markdown (math/markdown rendering)
- lucide-react (icons)

---

## Getting started

### 1) Install dependencies

```bash
npm install
```

### 2) Configure environment

Create `client/.env` (optional):

```env
# Backend base URL
VITE_API_URL=http://localhost:5000
```

If `VITE_API_URL` is not set, the app will:

- In dev: assume backend runs on port `5000` on the same hostname
- In prod: use same-origin (`window.location.origin`)

See `src/lib/api.ts`.

### 3) Run dev server

```bash
npm run dev
```

Then open the URL printed by Vite (commonly `http://localhost:5173`).

---

## Scripts

- `npm run dev` — start Vite dev server
- `npm run build` — typecheck + production build
- `npm run preview` — preview production build locally
- `npm run lint` — lint the project

---

## Project structure

- `src/pages/` — route-level pages (Dashboard, Analytics, Documents, Quiz, Flashcards, etc.)
- `src/components/`
  - `layout/` — `AppLayout`, `Navbar`, `Sidebar`, `ThemeSwitcher/ColorModeToggle`
  - `document/` — document workspace modules (chat/quizzes/flashcards/content)
  - `ui/` — reusable UI primitives (button, card, modal, inputs, skeleton)
- `src/context/` — app-wide contexts (Auth)
- `src/lib/` — shared logic (API client, auth storage, analytics hooks/events, theme helpers)
- `src/routes/` — routing utilities (e.g., `RequireAuth`)

---

## API integration

The Axios instance is created in `src/lib/api.ts`.

- Automatically attaches `Authorization: Bearer <token>` for authenticated requests
- Base URL comes from `VITE_API_URL` or dev/prod defaults

Auth persistence is handled via `src/lib/authStorage.ts`.

---

## Theming (Light/Dark)

The theme uses the common “`html.dark` class” approach:

- Adds/removes `dark` class on the `<html>` element
- Persists choice in localStorage

Files:

- `src/lib/colorMode.ts`
- `src/components/layout/ColorModeToggle.tsx`

---

## Analytics refresh behavior

Analytics UI refreshes when key user actions happen (uploads, quiz submissions, flashcard reviews) using a simple invalidation event.

Files:

- `src/lib/analyticsEvents.ts`
- `src/lib/useAnalytics.ts`

---

## Build & deployment

- Build output is produced in `dist/`.
- For SPA hosting, configure rewrites so all routes serve `index.html`.
- Set `VITE_API_URL` to your deployed backend URL (unless same-origin).

---

## Troubleshooting

### Requests going to the wrong backend

- Confirm backend is running on port `5000`.
- Set `VITE_API_URL` explicitly.

### CORS errors

- Ensure the backend CORS config allows your frontend origin.
