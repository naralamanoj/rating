# 🎬 CineVault — Movie Rating & Review Platform

A production-grade, fully responsive Movie Rating & Review Platform inspired by IMDb, Letterboxd, and Rotten Tomatoes.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Routing | React Router v6 |
| Styling | Tailwind CSS (cinematic dark/light theme) |
| State | Redux Toolkit + localStorage persistence |
| Notifications | react-hot-toast |
| SEO | react-helmet-async + JSON-LD schema |

## Features

- **Home** — Featured hero, trending/top-rated/new/acclaimed carousels
- **Browse** — Search by title/director/cast, multi-select genre filters, sort options
- **Movie Detail** — Full metadata, interactive 1–10 star rating, reviews (add/edit/delete), related movies, JSON-LD schema
- **Watchlist & Favorites** — Persisted to localStorage, toggle from any card
- **Profile** — Stats dashboard, recent ratings & reviews
- **Dark/Light theme** — Cinematic palette, persisted preference
- **Accessibility** — ARIA roles, keyboard navigation, semantic HTML, AA contrast
- **SEO** — Per-page meta tags, JSON-LD Movie schema, semantic landmarks

## Getting Started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # Production build → dist/
npm run preview   # Preview production build
```

## Project Structure

```
src/
├── components/
│   ├── layout/     # Navbar, Footer, Layout
│   ├── movie/      # Hero, MovieCard, MovieRow, ReviewCard, StarRating
│   └── ui/         # Button, Badge, Input, Modal, Tabs, ScrollArea, Skeleton
├── data/           # movies.js — mock dataset (12 films)
├── hooks/          # useWatchlist, useFavorite, useShare
├── pages/          # HomePage, BrowsePage, MovieDetailPage, WatchlistPage, FavoritesPage, ProfilePage, NotFoundPage
├── store/          # Redux slices: watchlist, favorites, ratings, reviews, ui
├── styles/         # index.css (Tailwind + custom tokens)
└── utils/          # movieUtils.js, timeUtils.js
```

## TODO — Backend Integration

- [ ] Replace mock `movies.js` with live TMDb/OMDb API calls
- [ ] Add authentication (JWT / OAuth) for persistent user accounts
- [ ] Persist reviews and ratings to MongoDB/PostgreSQL
- [ ] Admin dashboard: daily reviews, top genres, user activity
- [ ] Infinite scroll / pagination on Browse page
- [ ] Trailer video playback (YouTube embed)
- [ ] AI/ML recommendation engine
- [ ] Multi-language support (i18n)

## Deployment

Deploy to **Vercel** (recommended):

```bash
npm run build
# Push to GitHub → connect repo in Vercel dashboard
```

Or **Netlify**:
```bash
npm run build
# Drag & drop dist/ folder to Netlify
```
