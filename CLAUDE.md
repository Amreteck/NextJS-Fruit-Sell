# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project

An online shop for selling exotic fruits, built with **Next.js (App Router) + TypeScript**.

### Current phase

- **Scope:** a single front page (`/`) that lists our fruit.
- **No database yet.** The database choice is TBD. All data is mocked in code.
- **No styling yet.** Styling is a later step. Do not add CSS, Tailwind, CSS modules, UI libraries, or `className`/`style` props. Use plain semantic HTML only.

### Out of scope until asked

Styling, images/assets, product detail pages, cart/checkout, payments, auth, a database or ORM, and API routes.

## Setup

Requires Node.js (LTS). The project files (`package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`) were written by hand to match `create-next-app` output (App Router, `src/` dir, `@/*` alias, no Tailwind). Run `npm install` once before anything else.

Commands:

- `npm install`: install dependencies
- `npm run dev`: start the dev server at http://localhost:3000
- `npm run build`: production build (run before calling work done)
- `npm run lint`: ESLint

## Structure

```
src/
  app/
    layout.tsx          # root layout: <html>, <body>, site title
    page.tsx            # front page (server component), lists fruit
  components/
    FruitList.tsx       # renders a <ul> of FruitCard
    FruitCard.tsx       # one fruit: name, origin, price, description, stock
  lib/
    types.ts            # Fruit type
    format.ts           # formatPrice(priceCents, unit)
    data/
      fruits.mock.ts    # mock fruit array
      fruits.ts         # getFruits() / getFruitBySlug(): the ONLY data entry point
```

## Data model

```ts
export type Fruit = {
  id: string;
  slug: string;          // URL-safe, for future /fruits/[slug] pages
  name: string;
  origin: string;        // country/region of origin
  description: string;
  priceCents: number;    // money is always integer cents
  unit: "each" | "lb" | "box";
  inStock: boolean;
  imageUrl?: string;
  season?: string;       // e.g. "May–Sep"
};
```

## Conventions

- **Data access goes through `src/lib/data/fruits.ts` only.** Pages and components must never import `fruits.mock.ts` directly. Accessor functions are `async` so that replacing the mock with a real database touches only this file.
- **Server components by default.** Add `"use client"` only when interactivity requires it.
- **Money** is stored as integer cents and formatted only at render time via `formatPrice` (`Intl.NumberFormat`, USD).
- **Mock data** should stay realistic and varied (roughly 8–10 fruits) and include at least one out-of-stock item so that state is exercised.
- Handle the empty-list case ("No fruit available").
- Use TypeScript strict mode, with no `any`.
- Keep components small and presentational. They receive data via props and do not fetch it.
