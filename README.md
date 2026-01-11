# Macabre MTG Search (Scryfall)

A modern, macabre-styled Magic: The Gathering card search UI built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS**, using the **Scryfall API**.

## Features

- 25 cards per page (fixed)
- Glassy “search + filters” panel (desktop) + hamburger filter drawer (mobile)
- Mana-symbol color filter (W/U/B/R/G)
- Type, rarity, set, mana value range, sorting + direction
- Hover tilt + “shine” effects on cards
- Click any card to open its official Scryfall page

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Notes

- Search uses a Next.js Route Handler that proxies to Scryfall. Update the User-Agent string in:
  `src/app/api/cards/route.ts` (and `src/app/api/sets/route.ts`) to your repo/contact.
