# Nikhil Sonawane · portfolio

Next.js (App Router) + TypeScript, exported as a static site.

## Edit copy

Every word on the site is in `content/site.ts`. The six case studies are the
`caseStudies` array there; one template (`app/work/[slug]/page.tsx`) renders
them, and a section only appears if it has content. Rule: no em dashes.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # type check
npm run build    # static site in ./out
```

## Deploy

- **Vercel:** import the repo, no settings needed.
- **Netlify:** import the repo; `netlify.toml` sets build `npm run build`, publish `out`.

## Preview mode (remove when going public)

Search engines are blocked three ways. Remove all three when the site goes live:

1. `robots` in `app/layout.tsx` (noindex, nofollow meta tag on every page)
2. `public/robots.txt` (Disallow: /)
3. The `X-Robots-Tag` header in `netlify.toml` and `vercel.json`

No analytics, cookies or tracking. Fonts are self-hosted at build time.

## Hero

`components/Hero.tsx`: a pinned stage of CSS/SVG layers moved by scroll from
one rAF loop (`lib/scroll.ts`, with Lenis). Visitors with reduced motion, or
without JS, get a static hero.
