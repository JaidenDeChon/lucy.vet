# lucy.vet

The marketing site for [Lucy VPMS](https://lucy.vet), a cloud veterinary practice management system. The clinic app itself lives at [app.lucy.vet](https://app.lucy.vet) in a separate repository.

Built with [Nuxt](https://nuxt.com), [Nuxt UI](https://ui.nuxt.com) and [Nuxt Content](https://content.nuxt.com). It started from the Nuxt UI SaaS template.

## What's where

| Path | What it holds |
| --- | --- |
| `content/0.index.yml` | Home page copy |
| `content/1.features.yml` | Features page copy |
| `content/2.pricing.yml` | Plans, prices and the pricing FAQ |
| `content/3.get-started.yml` | Get started page copy |
| `content/1.docs/` | The docs at `/docs` |
| `content.config.ts` | The schema each content file must match |
| `app/pages/` | One Vue page per route |
| `app/components/demo/` | Live replicas of app.lucy.vet screens used as product previews |
| `tools/share-preview/` | Source for the social share image (see its README) |

Sections in `content/*.yml` pick their preview with a `demo` key. `app/pages/index.vue` and `app/pages/features.vue` map each key to a demo component, and a section with no demo or image shows a placeholder.

`/login` redirects to app.lucy.vet, and `/signup` and `/sign-up` redirect to `/get-started` (see `routeRules` in `nuxt.config.ts`).

## Development

Use [Bun](https://bun.sh).

```bash
bun install
bun run dev        # http://localhost:3000
bun run lint       # Biome
bun run typecheck
bun run build
```

`NUXT_PUBLIC_SITE_URL` sets the site URL used for canonical links and share images (see `.env.example`). On Netlify the deploy's own URL is used.

## Copy

`.claude/agents/copy-humanizer.md` and `scripts/humanize_copy.py` keep the site's copy plain and check that an edit keeps every claim, link and number.
