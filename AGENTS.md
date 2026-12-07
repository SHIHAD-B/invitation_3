# Project: Wedding Invitation Website

A wedding invitation website built with Next.js (App Router, TypeScript, Tailwind CSS).

## Mobile-first

- This is a **mobile-first application**. Guests will open the invitation mainly on their phones.
- Design and build for small screens first (around 360-430px wide), then scale up to tablet and desktop with Tailwind breakpoints (`sm:`, `md:`, `lg:`).
- Write base styles for mobile and use min-width breakpoints for larger screens.
- Use touch-friendly tap targets (at least 44px) and readable text sizes.
- Keep pages light and fast on mobile networks: optimize images (`next/image`) and avoid heavy scripts.

## Colors

- The color palette is **beige-related**: warm, soft, neutral tones.
- Use beige, cream, sand, and warm brown or taupe shades for backgrounds, text, and accents.
- Avoid harsh, saturated, or cool colors unless the design specifically calls for them.
- Define palette colors as CSS variables / Tailwind theme tokens in `src/app/globals.css` and reuse them. Do not hard-code hex values in components.
- The exact shades will follow the design provided by the user.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
