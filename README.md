# Gyan Journey — Next.js Edition

A professional, production-ready Next.js (App Router) rewrite of the Gyan Journey
YouTube channel landing page — originally a Vite + React SPA, now a fully
server-rendered, SEO-optimized Next.js site.

## What changed vs. the original React/Vite app

- **App Router structure** — `src/app/layout.js` (root layout + metadata) and
  `src/app/page.js` (home page) replace `index.html` / `main.jsx`.
- **Server + Client Components** — static sections (Hero, About, Footer, etc.)
  render on the server; only interactive pieces (Navbar, Preloader, BackToTop,
  Contact form, VideoCard, StatCard, Reveal-on-scroll) are marked `"use client"`.
- **Real SEO** — full `metadata` export (title template, description, keywords,
  canonical URL, Open Graph, Twitter Card), plus generated `robots.txt` and
  `sitemap.xml` routes.
- **next/image** for the logo and video thumbnails.
- **Brand icons** — `lucide-react` dropped its YouTube/Instagram/Facebook/
  LinkedIn/GitHub icons a while back, so those five are now small inline SVGs
  in `src/components/BrandIcons.jsx`; everything else still uses lucide-react.
- Same visual design, same copy, same `src/data/content.js` — edit that one
  file to change videos, categories, stats, socials, or nav links.

## Getting started

```bash
npm install
npm run dev
```

Visit http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## Editing content

Everything text/data-driven lives in `src/data/content.js` — channel info,
about copy, video list (swap in real YouTube video IDs), categories, stats,
and social links. No other file needs to change for a content update.

## Notes

- Video IDs in `src/data/content.js` are placeholders — replace `dQw4w9WgXcQ`
  with your real YouTube video IDs.
- Add a real Open Graph image at `public/images/og-cover.jpg` (referenced in
  `src/app/layout.js` metadata) for link-preview cards.
- Update `siteUrl` in `src/app/layout.js`, `src/app/sitemap.js`, and
  `src/app/robots.js` to your real production domain before deploying.
