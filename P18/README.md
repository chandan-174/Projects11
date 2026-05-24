# AuraWeave (Frontend + Backend)

This folder contains a premium landing page **and** a lightweight backend (no frameworks).

## Run locally

From this folder:

```powershell
node server.js
```

Open:

- `http://localhost:5173`

## What the backend does

- Serves `index.html`, `style.css`, `script.js`
- API endpoints:
  - `GET /api/health`
  - `GET /api/bootstrap` (categories/products/trending/testimonials)
  - `POST /api/newsletter` `{ "email": "you@example.com" }`
  - `POST /api/checkout` `{ "items": [...] }`

Submissions are appended to:

- `P18/data/newsletter.jsonl`
- `P18/data/orders.jsonl`

## GitHub Pages note

GitHub Pages is **static hosting only**. The frontend will still load with local demo data, but the
backend endpoints won’t run on Pages. For a real deployment, host the backend separately (Render/Fly/Railway/VPS)
and point the frontend to it.

