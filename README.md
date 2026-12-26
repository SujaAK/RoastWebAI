# RoastWebAI

AI-powered website critique tool that generates structured feedback across **UI/UX**, **SEO**, **clarity**, **performance**, and **mobile friendliness**, along with actionable suggestions and an overall score.

## Tech Stack
- **Frontend (`RoastWeb/`):** React 19, Vite, Tailwind CSS v4, React Router, Framer Motion, React Circular Progressbar
- **Backend (`WebServer/`):** Node.js, Express 5, MongoDB (Mongoose)
- **AI Model:** `meta-llama/llama-3.1-8b-instruct` via Hugging Face Router (`router.huggingface.co`)

## Features
- Structured AI website critique via `/api/roast` (UI/UX, SEO, clarity, performance, mobile scores + suggestions)
- Animated score cards and results view (`/result`)
- Newsletter subscription persistence via `/api/subscribe` (MongoDB)

## Local Setup

### 1. Backend (`WebServer/`)
```bash
cd WebServer
npm install
cp .env.example ../.env
npm run dev
```

### 2. Frontend (`RoastWeb/`)
```bash
cd RoastWeb
npm install
npm run dev
```

## Environment Variables
Create a `.env` file at the repo root (or copy `WebServer/.env.example`):
- `PORT` (defaults to `3000`)
- `MONGO_URI`
- `HF_API_KEY`

## Note
The current implementation evaluates the submitted URL string via prompt only and does not crawl or render the target page's HTML.

## License
MIT
