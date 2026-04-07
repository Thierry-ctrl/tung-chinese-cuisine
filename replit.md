# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains a premium restaurant website for Tung Chinese Cuisine in Kigali, Rwanda.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite + Tailwind CSS v4 + Framer Motion
- **Fonts**: Playfair Display (serif headlines) + DM Sans (body) — loaded via CSS @import in index.css

## Artifacts

### Tung Chinese Cuisine (`artifacts/tung-cuisine`)
- Premium, mobile-first dark-luxury themed restaurant website
- Single-page app with sections: Hero, Story, Experience, Menu, SignatureDish, Reviews, Contact
- Dark theme only (near-black background `45 10% 5%`, lacquer red-orange primary `15 74% 40%`, brushed gold secondary `38 56% 55%`)
- All business content centralized in `src/content/siteContent.ts` (menu, hours, contact, reviews, section labels, CTA text)
- Sticky mobile reservation CTA bar at bottom of screen
- Hero: centered headline + circular dim sum platter image with gold ring accents
- Menu: tabbed categories with dotted price separators (Bamzi-style)
- SEO: OG tags in index.html + runtime meta via SEO component; OG image at `/og-image.png`
- Brand assets: favicon.svg in public/, og-image.png in public/
- AI-generated editorial imagery in `src/assets/images/`
- Accessibility: aria-expanded/aria-controls on mobile menu, focus-visible outlines, semantic nav landmarks
- No backend required — purely presentational

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Content Updates

To update restaurant details (phone, hours, menu, reviews, section labels, CTA text, etc.), edit:
`artifacts/tung-cuisine/src/content/siteContent.ts`

This single file controls all user-facing copy. Components reference it for headings, labels, button text, disclaimers, and business information.

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
