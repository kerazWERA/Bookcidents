# BOOKCIDENTS

A minimal, editorial reader community uniting **Instagram-style visual book reviews**, **Goodreads-style ratings & shelves**, **reading habit tracking**, a **smart AI recommendation curator**, and a peer-to-peer **Buy, Trade, Sell & Donate** book exchange.

## Features

- **Community Journal (Feed)** — Reader moments bar ("Currently Reading"), visual editorial photography and quote cards, star ratings, inline comments, likes, bookmarks, and quick shelf toggles.
- **Browse by Genre** — Curated shelves across 8 genres with pace filtering, live search, clothbound cover cards, and instant `Want to Read / Reading / Read` management.
- **Your Reading Habits** — Editable annual reading goal, daily streak, interactive currently reading page slider & finish button, weekly minutes bar chart, 6-month pages area chart, dynamic genre balance, and preferred reading window/mood settings.
- **AI Book Curator** — Natural-language mood prompt with poetic presets, genre/mood/pace/length controls, match percentages, and personalized explanations synced with your reading habits. Works out of the box locally (zero API keys required); swap in an LLM endpoint inside `src/utils/recommender.ts` anytime.
- **Exchange (Buy, Trade, Sell & Donate)** — Filterable circular book marketplace with shipping/genre filters, condition tags, request/trade/donation messaging, and a live "+ List a Book" form.
- **Reader Profile & Shelves** — Combined visual journal grid, saved posts, reading shelves, and your exchange listings.
- **Persistent State** — All likes, comments, shelves, reading progress, reviews, and listings persist automatically in `localStorage`.

## Run Locally

```bash
npm install
npm run dev
```

## Build & Deploy

```bash
npm run build
```

Ready for instant static deployment on **Vercel** (`vercel.json` included), **Netlify** (`netlify.toml` included), or **Cloudflare Pages** (publish directory: `dist`).
