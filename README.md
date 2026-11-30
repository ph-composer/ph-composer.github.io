# PH-Composer Landing Page

Public landing page for PH-Composer, deployed to GitHub Pages via GitHub Actions.

## Stack

- **Framework**: Astro 5 (`output: "static"`) with `@astrojs/sitemap`
- **Package manager**: `pnpm`
- **Fonts**: Self-hosted Figtree (400, 500, 700) and DM Mono (400, 500) via `@fontsource` (zero third-party font requests)
- **Brand assets**: Vendored from [`ph-composer/brand`](https://github.com/ph-composer/brand)

## Development

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # Static output to dist/
pnpm preview  # Preview built site
```

## Deployment

Automated via `.github/workflows/deploy.yml` on push to `main`:

1. `pnpm install --frozen-lockfile && pnpm build`
2. `actions/upload-pages-artifact` uploads `dist/`
3. `actions/deploy-pages` deploys to GitHub Pages

## DNS and Custom Domain

Currently served at `https://ph-composer.github.io`. Custom domain cutover (apex A records, `www` CNAME, `public/CNAME`, HTTPS enforcement, and registrar/renewal notes) will be documented here in stage `BR-06`.

## License and Trademark

Source code and documentation in `ph-composer/ph-composer-skp` are licensed under `AGPL-3.0-or-later`. The "PH-Composer" name and Lift mark are reserved for official releases; see [`ph-composer/brand/BRAND_USAGE.md`](https://github.com/ph-composer/brand/blob/main/BRAND_USAGE.md).
