# Bokrah Retail Website & Landing Page

Official Next.js (App Router + TypeScript) landing page, release distribution portal, and privacy policy for **Bokrah Retail**.

## Features
- **Next.js App Router & TypeScript**: Modular React architecture with shared layout, navigation, and metadata.
- **Cached Server-Side GitHub Releases**: Fetches official releases from `Mahfoud-Sa/bokrahRetail` on the server with ISR caching (`revalidate: 300`) and built-in fallback data.
- **Bilingual & RTL Support**: Instant English ↔ Arabic switching (`LanguageProvider`) with automatic `lang`/`dir` updates and `localStorage` persistence.
- **Legacy URL Redirects**: Permanent redirects from `/index.html`, `/releases.html`, and `/privacy-policy.html` to `/`, `/releases`, and `/privacy-policy`.
- **Interactive Product Showcase & FAQ**: Desktop POS mockup, system requirements, and interactive FAQ accordion.

## Routes
- `/` — Landing page & download center
- `/releases` — Official release archive & version history
- `/privacy-policy` — Google Play & Windows privacy policy

## Local Development
```bash
npm install
npm run dev
```
Then open `http://localhost:3000`.

## Production Build
```bash
npm run build
npm run start
```
