# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project

An online shop for selling exotic fruits, built with **Next.js (App Router) + TypeScript**.

### Current phase

- **Scope:** a single front page (`/`) that lists our fruit.
- **No database yet.** The database choice is TBD. All data is mocked in code.
- **Styling** uses plain CSS: `src/app/globals.css` for design tokens and base styles, and a CSS Module next to each component (`FruitCard.module.css`, etc.). See "Styling" below.

### Out of scope until asked

Images/assets, product detail pages, cart/checkout, payments, auth, a database or ORM, and API routes.

## Setup

Requires Node.js (LTS). The project files (`package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`) were written by hand to match `create-next-app` output (App Router, `src/` dir, `@/*` alias, no Tailwind). Run `npm install` once before anything else.

Commands:

- `npm install`: install dependencies
- `npm run dev`: start the dev server at http://localhost:3000
- `npm run build`: production build (run before calling work done)
- `npm run lint`: ESLint

### Project skills

- `/branch [name]` (`.claude/skills/branch/SKILL.md`): switches to a git branch. It asks how to handle uncommitted changes (stash, bring along, commit, or cancel), tracks a branch that only exists on `origin`, offers to create a missing one, and flags when `npm install` is needed. It never discards changes. Only the user starts it.

### Local machine notes (Windows)

- Node.js is a portable install at `%LOCALAPPDATA%\Programs\node-v26.14.0-win-x64` (on the user PATH). A shell opened before PATH was updated won't find `npm`; refresh `$env:Path` from the Machine and User values.
- `.claude/launch.json` starts the dev server for the Claude desktop app's browser pane using that absolute `node.exe` path. Update it if Node moves or on another machine.
- Stop the dev server before `npm run build`; both write to `.next/`.
- Windows PowerShell 5.1 splits native-command arguments containing double quotes, so a `git commit -m` message with `"` in it breaks. Write the message to a file and use `git commit -F <file>`.

## Structure

```
src/
  app/
    globals.css         # design tokens (light + dark) and base element styles
    layout.tsx          # root layout: <html>/<body>, metadata, Nunito font, imports globals.css
    page.tsx            # front page (server component): header + fruit list
    page.module.css     # page container and header styles
  components/
    FruitList.tsx       # renders a <ul> of FruitCard, or the empty message
    FruitList.module.css  # list column + per-position placeholder colours
    FruitCard.tsx       # one fruit row: placeholder, name, price, origin, season, stock, description
    FruitCard.module.css  # row layout, placeholder, price, out-of-stock styles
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

## Styling

- **No Tailwind or UI libraries.** Use CSS Modules (`Component.module.css` beside `Component.tsx`) plus `src/app/globals.css`.
- **Use the design tokens** (`--color-*`, `--radius-*`, `--shadow-*`, `--page-*`) defined on `:root` in `globals.css`. Don't hard-code colours in component CSS; add a token instead. Most colour tokens have a dark-mode value under `@media (prefers-color-scheme: dark)`; when you add or change one, decide whether it needs a dark value too. The one allowed exception is the placeholder gradient colours in `FruitList.module.css` (see below); they are temporary and go away when real images arrive.
- **Look and feel:** bold tropical and playful. Mango (`--color-primary`), dragon-fruit magenta (`--color-secondary`) and lime (`--color-accent`) on white, with a navy dark mode.
- **Fonts:** a single rounded family, Nunito, loaded with `next/font/google` in `layout.tsx` and exposed as `--font-body`. Headings use heavy weights (800–900) rather than a second font.
- **Layout** must work from 320px phone width up. Fruit is shown as horizontal list rows (picture left, details right; 96px picture on phones, 160px from 600px wide) in a column capped at `--page-max-width`.
- Card placeholder colours (`--swatch-from` / `--swatch-to`) are set per card position in `FruitList.module.css` until real fruit images are added.
- Respect `prefers-reduced-motion` for any animation.
