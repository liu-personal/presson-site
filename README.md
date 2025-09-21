# PressOn by YourBrand

A minimal multi-page React site (Vite + Tailwind + React Router) for Press‑On Nails, ready to deploy on **Vercel**.

## Quick Start

```bash
# 1) Install dependencies
npm install

# 2) Run locally
npm run dev

# 3) Build
npm run build

# 4) Preview production build
npm run preview
```

## Files you should edit

- `src/App.jsx`: update brand name, email/instagram, product details, and **PAYMENT_LINK_*** URLs.
- `index.html`: page title and description.
- `vercel.json`: SPA rewrite (leave as-is).

## Deploy to Vercel

1. Push this project to a **new GitHub repository**.
2. In Vercel: **Add New… → Project → Import from GitHub** → pick your repo.
3. Framework: **Vite** (auto-detected). Build: `npm run build`. Output: `dist`.
4. Click **Deploy**. Your site URL will appear. Add a custom domain later in Project → Settings → Domains.
