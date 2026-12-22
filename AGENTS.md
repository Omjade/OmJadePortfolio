# omjade.com: guide for contributors and coding agents

Next.js 16 (App Router), React 19, TypeScript. Before changing framework code, read the matching guide in
`node_modules/next/dist/docs/`: Next 16 differs from older versions (`proxy.ts` replaces middleware, `params` are async,
`revalidateTag` needs a profile, `next/image` uses `preload`).

## Layout

| Path | What |
| --- | --- |
| `src/designs/<page>/` | Pages converted from the HTML designs (`scripts/design-to-jsx.mjs`), then edited by hand. `<page>.css` is the design CSS scoped under `.pg-<page>`; `responsive.css` is the tablet and phone layer. |
| `src/app/` | Routes, metadata, structured data, API routes, `/admin` |
| `src/components/site/` | Shared header (with phone menu) and footer |
| `src/components/forms/` | Signup and contact forms (wrap the design's own markup) |
| `src/lib/site.ts` | The one settings record: address, email, social links, prices |
| `src/lib/sections.ts` | Which sections are live. Links to a section show only when it is live |
| `src/lib/forms.ts` | Form rules, used in the browser and on the server |
| `src/server/` | Database, capture (save first), delivery queue, Kit, Resend, guards |
| `scripts/` | Converter, screenshots and layout check, site crawl, browser journeys, migrations |

## Rules

1. The look comes from the designs. Port, don't reinvent. Fix phone and tablet layouts in `responsive.css`.
2. Portfolio text must match today's live site word for word (`scripts/text-compare.mjs`).
3. No dead links: link to a section only through `live` in `src/lib/sections.ts`.
4. Every form entry is saved to the database first, then delivered through the outbox.
5. Never invent numbers, clients or reviews. No emoji and no em or en dashes in site copy. Prices in USD.
6. Database changes only add things (`src/server/db/migrations.ts`); removals happen in a later release.

## Commands

```bash
npm run dev            # local site; data goes to the embedded database in .data/
npm run typecheck && npm run lint && npm test
npm run check:site     # crawl: status, titles, descriptions, canonicals, links (site must be running)
npm run check:e2e      # browser journeys: signup, contact, phone menu, no-JavaScript form, admin lock
node scripts/shot.mjs http://localhost:3000/ out/home 390,820,1440 --full   # screenshots + layout check
```

Local `/admin` sign-in: put `ADMIN_DEV_LOGIN=1` in `.env.local`. All keys are listed in `.env.example`.
