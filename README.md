# Baby Name Finder ✨

Discover beautiful baby names by theme, meaning, origin and gender — save your
favourites, hear a name spelled out loud, and generate fresh name ideas from
any name or word you type in.

**Live demo:** https://baby-name-5ogu.vercel.app/

## Features

- **Themed collections** — Discover, Celestial, Royal, Mythical and Hindi name lists
- **Search & filter** — search by name or meaning, search by origin, and filter by girls / boys / unisex
- **Name details** — click any card for pronunciation, meaning, origin, popularity, personality notes and variants
- **Favourites** — save names with the heart button; they persist in your browser (localStorage)
- **Hear it spelled** — text-to-speech spells the name out and says it aloud
- **Name generator** — type a name or word and generate 20 similar name ideas (powered by the Express backend + Gemini)
- **Dark mode** toggle and a responsive card layout

## Tech stack

- **Frontend:** React 19 + Vite, plain CSS
- **Backend:** Node.js + Express (`Backend/`), Google Gemini API for name generation
- **Deployment:** Vercel (frontend)

## Run locally

Frontend:

```bash
npm install
npm run dev
```

Backend (needed only for the name generator):

```bash
cd Backend
npm install
# create Backend/.env with your Gemini key (see .env.example)
npm start
```

With the backend running on port 3000, the frontend finds it automatically in
development — no configuration needed.

## Environment variables

See [`.env.example`](.env.example) for the full list (names only):

| Variable | Where | Purpose |
| --- | --- | --- |
| `VITE_API_URL` | Frontend (build time) | Base URL of the deployed backend, e.g. `https://your-backend.example.com`. If unset in production, the generator shows a friendly "not available yet" message and the rest of the app works as normal. |
| `MY_SECRET_KEY` | Backend | Gemini API key |
| `PORT` | Backend | Port for the Express server (default `3000`) |

## Scripts

```bash
npm run dev      # start the Vite dev server
npm run build    # production build
npm run preview  # preview the production build
npm run lint     # run ESLint
```
