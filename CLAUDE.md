# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # start dev server (Turbopack)
npm run build    # production build
npm run lint     # eslint (flat config via eslint-config-next)
```

There are no tests in this project.

## Stack

- **Next.js 16.2.4** (App Router, Turbopack) — breaking changes from the 13/14/15 era you might remember; when in doubt, consult `node_modules/next/dist/docs/` (the docs are shipped with the package). See `AGENTS.md`.
- **React 19.2.4**, TypeScript strict mode
- **Tailwind CSS v4** — config lives inside `app/globals.css` using `@import "tailwindcss"` and a `@theme { … }` block. There is **no** `tailwind.config.*` file.
- **framer-motion** for motion

Path alias: `@/*` → repo root.

## Architecture

Single-page wedding invitation. Everything composes in `app/page.tsx`, which renders section components separated by decorative `Divider` SVGs.

**Design tokens** are declared as `--color-*` and `--font-*` custom properties inside the `@theme` block in `app/globals.css`. This automatically produces Tailwind utilities (`bg-gold`, `text-cream`, `font-display`, etc.). To add a color or font, add a `--color-foo` or `--font-foo` variable to `@theme` — do not create a Tailwind config file.

**Fonts** are loaded via `next/font/google` in `app/layout.tsx` (Playfair Display / Inter / Caveat), each with the `cyrillic` subset — the site is in Russian and any font you add must include cyrillic or text will silently fall back. The `variable` option on each font feeds the corresponding `--font-*` CSS variable that `@theme` remaps to `--font-display` / `--font-body` / `--font-script`.

**Scroll reveals**: `app/components/Reveal.tsx` is the canonical wrapper (framer-motion `whileInView` + `useReducedMotion`). Prefer wrapping section content with `<Reveal delay={…}>` rather than adding ad-hoc motion primitives — it already handles reduced-motion correctly.

**Section wrapper**: `app/components/Section.tsx` enforces consistent vertical rhythm and max-width. Every top-level section should use it (exception: `Hero`, which needs full-viewport height).

**RSVP flow**: form in `app/components/Rsvp.tsx` (client) → `POST /api/rsvp` → Telegram Bot API `sendMessage`. Required env vars: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` (see `.env.example`). The route handler validates input, HTML-escapes it, and formats timestamps in `Asia/Bishkek`. On failure the form keeps data and surfaces a user-visible error message.

## Placeholder convention

Content that the site owner must fill in is marked two ways, so both are searchable:

- `{{UPPERCASE_KEY}}` in source (e.g. `{{GROOM_NAME}}`, `{{VENUE_MAP_URL}}`, `{{TELEGRAM_CHAT_URL}}`, `{{TODO_GIFTS}}`)
- `// TODO: …` or `{/* TODO: … */}` comments next to inline data (schedule slots, Q&A answers, refs)

When adding new content that will need later replacement, follow the same convention. Note that `grep {{` also hits JSX/framer-motion style objects — prefer `grep '{{[A-Z_]+}}'` for real content placeholders.

## Image placeholders

External placeholder images (`placehold.co`) are used with `next/image` **and the `unoptimized` prop** because no `images.remotePatterns` is configured. When swapping a placeholder for a real remote URL, either add the host to `next.config.ts` `images.remotePatterns` or keep `unoptimized`. For local assets just drop them in `public/` and use a root-relative path.

## Deployment

Target is a self-hosted server (not Vercel). No edge-specific features, no rate-limiting store, and no Vercel KV / Upstash wiring — deliberately. If you add features that require durable state beyond the Telegram webhook, raise it first rather than assuming a KV store exists.
