<p>
  <a href="https://ph-composer.com">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ph-composer/ph-composer-design-system/main/design-system/assets/lockups/lockup-docs-horizontal-dark@2x.png" />
      <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/ph-composer/ph-composer-design-system/main/design-system/assets/lockups/lockup-docs-horizontal@2x.png" />
      <img alt="PH-Composer Docs" src="https://raw.githubusercontent.com/ph-composer/ph-composer-design-system/main/design-system/assets/lockups/lockup-docs-horizontal@2x.png" width="260" />
    </picture>
  </a>
</p>

# PH-Composer Website

Public landing site for PH-Composer at **[ph-composer.com](https://ph-composer.com)**, built with Astro and deployed to GitHub Pages via GitHub Actions.

[Live site](https://ph-composer.com) ·
[PH-Composer for SketchUp](https://github.com/ph-composer/ph-composer-skp) ·
[Design System](https://ph-composer.com/ph-composer-design-system/) ·
[GitHub Organization](https://github.com/ph-composer)

## Stack

- **Framework:** Astro 7 (`output: "static"`) with `@astrojs/sitemap`
- **Node.js:** 24 LTS
- **Package manager:** `pnpm`
- **Fonts:** Self-hosted Figtree (400, 500, 700) and DM Mono (400, 500) via `@fontsource` (zero third-party font requests)
- **Brand assets and tokens:** Vendored from `design-system/` in [`ph-composer/ph-composer-design-system`](https://github.com/ph-composer/ph-composer-design-system): the images under `public/` from `design-system/assets/`, and `src/styles/tokens.css` (the brand palette as `--phc-*`, Figtree as `--font-web`, DM Mono as `--font-web-mono`) from `design-system/tokens.css`. Do not edit `tokens.css` here; change `tokens.json` there and copy the regenerated file.

## Repository layout

| Path | Contents |
| --- | --- |
| `src/` | Astro pages, layouts, and `src/styles/tokens.css` |
| `public/` | Static assets, screenshots (`public/img/screenshots/`), favicons, and social preview |
| `.github/workflows/deploy.yml` | GitHub Actions workflow that builds and deploys to GitHub Pages |

## Development

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # Static output to dist/
pnpm preview  # Preview built site
```

## Deployment

The Pages workflow builds pull requests targeting `main`. Pushes to `main`, the daily schedule, and manual runs on `main` run the full deployment.

1. `pnpm install --frozen-lockfile && pnpm build`
2. `actions/upload-pages-artifact` uploads `dist/`
3. `actions/deploy-pages` deploys to GitHub Pages

## DNS and Custom Domain

**Domain:** `ph-composer.com`, registered at **DreamHost** (expires `2027-12-01`), **DNS Only** plan (no DreamHost hosting plan).

**DNS records** (managed in the DreamHost panel):

| Name | Type | Value | Purpose |
| --- | --- | --- | --- |
| `@` | `A` (x4) | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` | Apex domain to GitHub Pages |
| `www` | `CNAME` | `ph-composer.github.io` | `www` subdomain to GitHub Pages |
| `docs` | `CNAME` | `ph-composer.github.io` | Reserved for Track 3 docs hub (`BR-08`) |
| `@` | `NS` (x3) | `ns1-3.dreamhost.com.` | DreamHost nameservers (do not touch) |

**GitHub Pages config:** Source = GitHub Actions workflow, custom domain = `ph-composer.com`, HTTPS enforced.

## Related repositories

- [`ph-composer-skp`](https://github.com/ph-composer/ph-composer-skp): PH-Composer for SketchUp extension source and releases
- [`ph-composer-design-system`](https://github.com/ph-composer/ph-composer-design-system): Brand tokens, Open Floorplan assets, and panel component guidelines
- [`ph-composer-library-provider-example`](https://github.com/ph-composer/ph-composer-library-provider-example): Example third-party Library provider extension

## License and Trademark

This website's source code and documentation are licensed under [AGPL-3.0-or-later](LICENSE).

Source code and documentation in `ph-composer/ph-composer-skp` are licensed under `AGPL-3.0-or-later`. The **PH-Composer** name and **Open Floorplan** mark are reserved for official releases; see [`design-system/brand.md`](https://github.com/ph-composer/ph-composer-design-system/blob/main/design-system/brand.md#4-name-and-trademark-policy) in the design system repository.

Started by [BLDGTYP, LLC](https://www.bldgtyp.com).
