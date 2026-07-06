# AI Engineering Workspace

Four AI-powered developer tools. **Completely free** — powered by Puter.js (no API key, no backend, no cost).

## How the free AI works

This app uses [Puter.js](https://puter.com) which gives every user their own free AI quota. When a user first runs a tool, Puter.js pops up a quick sign-in (free Puter account). After that, all AI calls are covered by the user's Puter account — not yours as the developer.

**You pay nothing. Users pay nothing. It just works.**

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173 — no `.env` file needed, no backend to start.

## Deploy to Netlify

```bash
# Push to GitHub
git init && git add . && git commit -m "init"
git remote add origin https://github.com/YOUR_USERNAME/ai-engineering-workspace.git
git push -u origin main
```

Then on [netlify.com](https://netlify.com):
1. Add new site → Import from GitHub → select repo
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Deploy

No environment variables needed. The `netlify.toml` file handles routing so page refreshes don't break.

## Structure

```
src/
├── services/puter.ts        ← All AI calls via Puter.js (replaces entire backend)
├── pages/                   ← Overview, ExplainBug, ReviewCode, GenerateTests, DebugMate
├── components/layout/       ← AppShell, Sidebar (live feed), TopBar
├── components/workflow/     ← Shared UI
└── store/                   ← In-memory session state
netlify.toml                 ← Redirect rules (fixes page refresh on Netlify)
```

## Built by

Stephen Sappor Jnr.
