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
| `src/content/`, `content/` | Blog and news loaders, Labs pages, videos; posts and stories as Markdown |
| `src/components/dot/`, `src/content/dot.ts` | Dot, the logo dot that peeks from the corner with one line and one link per section |
| `src/components/labs/` | Jade AI Labs header, footer and page templates |
| `src/server/` | Database, capture (save first), delivery queue, Kit, Resend, guards |
| `scripts/` | Converter, screenshots and layout check, site crawl, browser journeys, migrations |

## Rules

1. The look comes from the designs. Port, don't reinvent. Fix phone and tablet layouts in `responsive.css`.
2. Portfolio text must match today's live site word for word (`scripts/text-compare.mjs`).
3. No dead links: link to a section only through `live` in `src/lib/sections.ts`.
4. Every form entry is saved to the database first, then delivered through the outbox.
5. Never invent numbers, clients or reviews. No emoji and no em or en dashes in site copy. Prices in USD.
6. Database changes only add things (`src/server/db/migrations.ts`); removals happen in a later release.
7. One type scale and button height for every page live in `src/app/globals.css`. Text must pass WCAG AA contrast (`scripts/ui-audit.mjs`), and pages stay balanced left and right (`scripts/balance.mjs`).
8. News needs two sources and is written by hand, so nothing updates it automatically; new blog posts and stories stay `draft` until Om approves them. Home "The Latest" and `/blog` fill themselves from published posts.
9. When you add an environment key, form list or scheduled job, `tests/alignment.test.ts` checks that code, docs and settings still match.

10. Post addresses are `/blog/<niche>/<title>` (niche = `path` in `src/content/taxonomy.ts`). Use `post.url` and `categoryUrl()`, never a hand-written address.
11. Visits are counted without cookies, visitor IDs or stored IP addresses (`src/lib/visit.ts`, `src/app/api/hit/`). Keep it that way, and keep `/privacy` true. A form also sends the first page of the visit (`src/lib/arrival.ts`, memory only).
12. `/admin` opens only with Om's password and phone code (`src/server/signin.ts`). There is no other way in, also not in development. Every admin page and action checks the session itself. New form or job routes must use the guards in `src/server/guard.ts`; new outside scripts or embeds need a line in the CSP in `next.config.ts`.

13. Industry pages live at `/labs/ai-for-<id>`, country pages at `/labs/ai-automation-agency-<country>`. Name an address after what people search for.
14. Blog and news pictures are official: a company's real logo (`brand:` in the story, drawn from `BrandIcon.tsx`), a press image with a credit where its terms allow it, or our own screenshots. No AI-made pictures. Stock photos are CC0 only, listed in `docs/photo-sources.md`, and never shown as clients or team.
15. The agency takes on any AI work. Never write that it does "only" certain things; send open requests to `/labs/contact`.
16. Affiliate links are written `[text](partner:<id>)` and live only in `src/content/partners.ts`. Never paste one into a post. Recommend only tools Om has used, and never state a rate, result or test that didn't happen. Ad places are in `AdSlot.tsx`; read its notes before switching one on.

## Commands

```bash
npm run dev            # http://localhost:3300; data goes to the embedded database in .data/
npm run typecheck && npm run lint && npm test
npm run check:site     # crawl: status, titles, descriptions, canonicals, links (site must be running)
npm run check:e2e      # after a build, on its own server and throwaway database; browser journeys: signup, contact, phone menu, no-JavaScript form, admin lock
node scripts/shot.mjs http://localhost:3300/ out/home 390,820,1440 --full   # screenshots + layout check
```

Local `/admin` sign-in: run `npm run admin:setup` once. Needed keys are in `.env.example`, optional ones in `README.md`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
