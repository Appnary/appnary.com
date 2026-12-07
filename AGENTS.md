# AGENTS

Public landing site for **appnary.com** (Next.js, Railway). Workspace docs live in the private `Appnary/workspace` repo.

## SEO

- The `/vs/` indexing gate is open (30 of 30 sitemap URLs indexed, 26 Nov 2026). Each new `/vs/` or `/alternatives/` page still needs the owner's go-ahead, and every competitor fact must come from a source we can link.
- New page metadata goes through `withPageSeo()` in `lib/seo.ts`. That sets an HTTPS-apex canonical and page-specific Twitter tags.
- Do not restore `public/robots.txt`. `app/robots.ts` must win (`Disallow: /api/`, allow `/api/llms.txt` and `/api/llms-full.txt`).
- Do not add `AggregateRating` or review schema unless the ratings are real and public.
- Do not add `SoftwareApplication.installUrl` until `https://apps.shopify.com/pixel-tracker` returns 200.
- Do not add Compare to the main nav. Footer and in-page links are enough.
- Canonicals are HTTPS apex only (`https://appnary.com/...`).

## Performance

Use `.cursor/rules/performance.mdc` for homepage performance changes and `.cursor/skills/lighthouse-performance/SKILL.md` for score measurement and production verification.
