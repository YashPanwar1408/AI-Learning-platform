# AI Learning Platform (MERN) — Razorpay + Tokenized AI

A full‑stack **AI-assisted learning platform** built on the **MERN stack** (MongoDB, Express, React, Node.js).

Core idea: upload a PDF → turn it into an interactive learning workflow (notes/summary, chat, quizzes, flashcards, courses, analytics). AI usage is **tokenized** and tokens are purchased via **Razorpay**.

![AI Learning Platform Dashboard](client/src/assets/hero.png)

Repo structure:
- `client/` — React + TypeScript + Vite frontend
- `server/` — Node.js + Express + MongoDB backend

---

## Features

- JWT authentication (register/login)
- PDF document workspace (upload, extract text)
- AI actions: summary/notes, explain concept, study plan, practice lab, knowledge graph
- AI chat per document
- Quiz generation + attempts
- Flashcards + spaced repetition review
- Analytics + progress tracking
- Courses (from document and custom course builder)
- Razorpay payments to buy token packs

---

## Token system (how billing works)

### What gets charged

Tokens are **debited server-side** for AI-heavy actions only (not for listing pages, viewing docs, or reviewing a flashcard).

New accounts start with **50 free tokens**.

Important behaviors:

- **Atomic debits**: tokens are deducted with a DB check so tokens can’t go negative.
- **Cache-aware**: some endpoints only charge on a cache miss.
- **Refund on failure**: if the AI provider fails or output is invalid, the server refunds tokens.
- **Client auto-sync**: whenever a debit/refund happens, responses include `tokensRemaining` so the UI updates immediately.

### Token packs (Razorpay)

Configured in the backend token-pack map:

| Pack | Price | Tokens | Plan |
|------|-------|--------|------|
| starter | ₹99 | 100 | free |
| pro | ₹499 | 700 | pro |
| premium | ₹999 | 2000 | premium |

### Token costs (server-enforced)

These are centralized in `server/utils/tokenCosts.js`.

Fixed costs:

- Chat message: **2**
- Document summary/notes (cache miss only): **5**
- Explain concept (cache miss only): **3**
- Study plan (cache miss only): **5**
- Knowledge graph: **8**
- Practice lab: **10**
- Performance analysis: **5**
- Course from document (multi-call generation): **20**

Variable costs:

- Quiz generation: **3 + ceil((questions − 5) / 5)** (questions capped to 20)
- Flashcards generation: **3 + ceil((cards − 12) / 10)** (cards capped to 50)
- Custom course: **3 + 2 × modules** (modules capped to 12)

### Insufficient tokens

If a user doesn’t have enough tokens, the API returns **HTTP 402** with a payload like:

```json
{
	"message": "Insufficient tokens",
	"requiredTokens": 5,
	"currentTokens": 2,
	"action": "summary"
}
```

---

## Getting started (local)

### 1) Prerequisites

- Node.js (LTS recommended)
- MongoDB (local or Atlas)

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

### 3) Environment variables

#### Backend (`server/.env`)

Minimum required:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=replace_with_a_long_random_secret

# AI (Groq)
GROQ_API_KEY=your_groq_api_key

# Razorpay (server-side secret)
RAZORPAY_KEY_ID=rzp_test_...
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

Optional (PDF upload storage):

```env
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

#### Frontend (`client/.env`)

```env
# Backend base URL (optional)
VITE_API_URL=http://localhost:5000

# Razorpay public key (safe to expose)
VITE_RAZORPAY_KEY_ID=rzp_test_...
```

If `VITE_API_URL` is not set, the app defaults to:

- Dev: `http(s)://<hostname>:5000`
- Prod: same origin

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

---

## Razorpay payment flow (high level)

1. Client requests an order: `POST /api/payment/create-order` with `{ planType }`
2. Server creates a Razorpay order and stores it in `payments`
3. Client opens Razorpay Checkout with returned `orderId`
4. On success, client calls: `POST /api/payment/verify` with `{ razorpay_order_id, razorpay_payment_id, razorpay_signature }`
5. Server verifies HMAC signature and credits tokens + upgrades plan

Note: Razorpay receipts have a **40 character max**; the backend generates short receipts automatically.

---

## Troubleshooting

- **429 rate limit from Groq**: wait and retry (the API may return `retryAfterSeconds`).
- **402 insufficient tokens**: buy a token pack in Pricing.
- **Razorpay order creation fails**: check `RAZORPAY_KEY_ID` + `RAZORPAY_KEY_SECRET`.
- **Frontend missing Razorpay key**: set `VITE_RAZORPAY_KEY_ID`.

---

## Scripts

Client (`client/`): `npm run dev`, `npm run build`, `npm run preview`, `npm run lint`

Server (`server/`): `npm run dev`, `npm start`
