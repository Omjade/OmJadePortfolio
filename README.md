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
For the dashboard, run `npm run admin:setup` once (password and phone code), restart, then open http://localhost:3300/admin.

| Dashboard page | What it shows |
| --- | --- |
| Overview | Newest signups, messages and problems |
| Analysis | Visits, brands side by side, sources, countries, pages and what to do next |
| SEO | Every post and Labs page with its title, keywords, description, questions and views |
| Setup | Which services are connected, who can sign in and the sign-in log |

Only Om's password together with the code from Om's phone opens it. Lost the phone or the password? Run the setup again and replace the two values in Vercel.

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
| `/api/jobs/outbox` | Retry deliveries, daily. Page views and forms also retry what is due, at most every 5 minutes |
| `/api/jobs/summary`, `/api/jobs/prices` | Daily email to Om, daily price check |
| `/api/health` | Uptime check |

## Publish content

| What | Where |
| --- | --- |
| Blog post | `content/blog/<title-in-the-address>.md`, live at `/blog/<niche>/<title>` |
| News story | `content/news/<address>.md`, with at least two sources |
| Labs pages | `src/content/labs.ts`, industries in `labs-industries.ts`, countries in `labs-countries.ts`, first projects per country in `labs-starts.ts` |
| Links between blog posts and agency pages | `src/content/connect.ts` |
| Community and product questions | `src/content/faqs.ts` |
| Photo sources | `docs/photo-sources.md` |
| Prices, links, products | `src/lib/site.ts` |
| Home videos | `src/content/videos.ts` |

Every post needs: title, seoTitle, description, category, primaryKeyword, secondaryKeywords, geoKeywords, dek (excerpt) and imageAlt.
The build stops if one is missing. After adding a post, run `npm run og blog` to draw its featured image (site must be running).

`status: draft` shows only on your computer. Change it to `published` to go live.
Blog, News and Free appear on the live site when switched on in `src/lib/sections.ts`.

## Check before you push

```bash
npm run typecheck && npm run lint && npm test && npx next build
npm run check:site     # links, titles, descriptions (site must be running)
npm run check:e2e      # signup, contact, menu, admin lock
```

All environment keys are explained in `.env.example`. Never commit real values.
