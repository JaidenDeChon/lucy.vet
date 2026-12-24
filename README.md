# lucy.vet

The marketing site for [Lucy VPMS](https://lucy.vet), a cloud veterinary practice management system. The clinic app itself lives at [app.lucy.vet](https://app.lucy.vet) in a separate repository.

Built with [Nuxt](https://nuxt.com), [Nuxt UI](https://ui.nuxt.com) and [Nuxt Content](https://content.nuxt.com). It started from the Nuxt UI SaaS template.

## What's where

| Path | What it holds |
| --- | --- |
| `content/0.index.yml` | Home page copy |
| `content/1.features.yml` | Features page copy |
| `content/2.pricing.yml` | The plan, its price and the pricing FAQ |
| `content/3.get-started.yml` | Get started page copy |
| `public/join-request-form.html` | The static copy of the "Ask to join" form that Netlify Forms reads at deploy time. Its field names must match `app/components/JoinRequestForm.vue`. |
| `content/1.docs/` | The docs at `/docs` |
| `content.config.ts` | The schema each content file must match |
| `app/pages/` | One Vue page per route |
| `app/components/demo/` | Live replicas of app.lucy.vet screens used as product previews |
| `tools/share-preview/` | Source for the social share image (see its README) |
| `public/hero/` | The home page photo of Lucy as AVIF and WebP at 480, 640, 768 and 1024px wide, resized from `public/lucy.png` (AVIF quality 60, WebP quality 80). Remake all eight if the photo changes. |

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

## Join requests

The form on `/get-started` posts to [Netlify Forms](https://docs.netlify.com/manage/forms/setup/), so there is no server code or API key. In the Netlify project, turn on **Forms > Enable form detection** before a deploy, then add an email notification for the `join-request` form. Until detection is on, requests are not saved.

## Copy

`.claude/agents/copy-humanizer.md` and `scripts/humanize_copy.py` keep the site's copy plain and check that an edit keeps every claim, link and number.
