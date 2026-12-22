# omjade.com

The website of Om Jade: portfolio, community, store, Jade AI Labs, blog and AI news.
Next.js 16, React 19, TypeScript, Postgres (Neon). Hosted on Vercel.

## Run it

Needs Node 24 or newer.

```bash
npm install
npm run dev        # http://localhost:3300
```

No accounts are needed locally. Data goes to an embedded database in `.data/`, and emails are marked "skipped".
For the dashboard, put `ADMIN_DEV_LOGIN=1` in `.env.local`, then open http://localhost:3300/admin.

## How it fits together

```text
Form on a page -> /api/subscribe or /api/contact -> database -> outbox -> Kit (list) and Resend (email)
Gumroad, Cal.com and Kit webhooks ---------------> database
Skool members (CSV import) ----------------------> database -> /admin
```

Every entry is saved first and delivered after, with retries. The browser and the server share the same rules (`src/lib/rules.ts`).

| Endpoint | Job |
| --- | --- |
| `/api/subscribe`, `/api/contact` | Check, save, queue emails |
| `/api/webhooks/gumroad`, `/calcom`, `/kit` | Sales, bookings, unsubscribes |
| `/api/jobs/outbox` | Retry deliveries, every 5 minutes |
| `/api/jobs/summary`, `/api/jobs/prices` | Daily email to Om, daily price check |
| `/api/health` | Uptime check |

## Publish content

| What | Where |
| --- | --- |
| Blog post | `content/blog/<address>.md` |
| News story | `content/news/<address>.md`, with at least two sources |
| Labs pages | `src/content/labs.ts` |
| Prices, links, products | `src/lib/site.ts` |
| Home videos | `src/content/videos.ts` |

`status: draft` shows only on your computer. Change it to `published` to go live.
Blog, News and Free appear on the live site when switched on in `src/lib/sections.ts`.

## Check before you push

```bash
npm run typecheck && npm run lint && npm test && npx next build
npm run check:site     # links, titles, descriptions (site must be running)
npm run check:e2e      # signup, contact, menu, admin lock
```

All environment keys are explained in `.env.example`. Never commit real values.
