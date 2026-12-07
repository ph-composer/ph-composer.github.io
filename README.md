# PH-Composer Landing Page

Public landing page for PH-Composer, deployed to GitHub Pages via GitHub Actions.

## Stack

- **Framework**: Astro 5 (`output: "static"`) with `@astrojs/sitemap`
- **Package manager**: `pnpm`
- **Fonts**: Self-hosted Figtree (400, 500, 700) and DM Mono (400, 500) via `@fontsource` (zero third-party font requests)
- **Brand assets and tokens**: Vendored from `design-system/` in [`ph-composer/ph-composer-design-system`](https://github.com/ph-composer/ph-composer-design-system): the images under `public/` from `design-system/assets/`, and `src/styles/tokens.css` (the brand palette as `--phc-*`, Figtree as `--font-web`, DM Mono as `--font-web-mono`) from `design-system/tokens.css`. Do not edit `tokens.css` here; change `tokens.json` there and copy the regenerated file.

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

**Domain**: `ph-composer.com`, registered at **DreamHost** (expires `2027-12-01`), **DNS Only** plan (no DreamHost hosting plan).

**DNS records** (managed in the DreamHost panel):

| Name | Type | Value | Purpose |
| --- | --- | --- | --- |
| `@` | `A` (x4) | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` | Apex domain to GitHub Pages |
| `www` | `CNAME` | `ph-composer.github.io` | `www` subdomain to GitHub Pages |
| `docs` | `CNAME` | `ph-composer.github.io` | Reserved for Track 3 docs hub (`BR-08`) |
| `@` | `NS` (x3) | `ns1-3.dreamhost.com.` | DreamHost nameservers (do not touch) |

**GitHub Pages config**: Source = GitHub Actions workflow, custom domain = `ph-composer.com`, HTTPS enforced.

## License and Trademark

Source code and documentation in `ph-composer/ph-composer-skp` are licensed under `AGPL-3.0-or-later`. The "PH-Composer" name and Open Floorplan mark are reserved for official releases; see [`design-system/brand.md`](https://github.com/ph-composer/ph-composer-design-system/blob/main/design-system/brand.md#4-name-and-trademark-policy) in the design system repository.
