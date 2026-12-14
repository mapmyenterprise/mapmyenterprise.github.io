# mapmyenterprise.com

Website and documentation of [/mapmyenterprise](https://github.com/mapmyenterprise/mapmyenterprise), the open, AI-first toolkit to map an enterprise in a week.

Built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build), deployed to GitHub Pages by GitHub Actions. No cookies, no analytics, no external fonts or CDNs.

## Develop

Requires Node.js 22.23.4 or newer (Astro 7); CI uses Node.js 24.

```sh
npm ci
npm run dev          # syncs content from the toolkit, then starts the dev server
npm run build:full   # sync + production build into dist/
npm run preview      # serve dist/
node scripts/check-links.mjs   # check internal links in dist/
```

### Content from the toolkit

`scripts/sync-toolkit.mjs` pulls generated content from a checkout of the toolkit repository (default `../mapmyenterprise`, override with `MME_TOOLKIT_DIR`):

| Source in the toolkit | Generated here (git-ignored) |
| --- | --- |
| `catalogs/capabilities/*.yaml` | `src/content/docs/catalogs/capabilities/` |
| `catalogs/questions/*.yaml`, `catalogs/occasions.yaml` | `src/content/docs/catalogs/questions/` |
| `catalogs/playbooks/*.md` | `src/content/docs/playbooks/library/` |
| `docs/spec.md`, `docs/reference/*.md` | `src/content/docs/reference/toolkit/` |
| `examples/southgate` exported with `dist/mapmyenterprise.mjs` | `public/examples/southgate/` (Map Viewer, context pack, report) |

If the toolkit or parts of it are missing, the sync writes fallback pages and warns; it never fails the build. The result is written to `src/generated/sync-report.json`.

### Structure

```text
src/content/docs/        pages (Markdown/MDX); blog posts in blog/
src/components/          Hero (landing hero), Landing (landing sections), Footer
src/styles/theme.css     colours, fonts, wordmark
astro.config.mjs         Starlight config, sidebar, blog plugin
scripts/                 sync-toolkit.mjs, check-links.mjs
```

## Deploy

`.github/workflows/deploy.yml` builds on every push, pull request, daily at 04:00 UTC, on manual dispatch and on a `toolkit-release` repository dispatch from the toolkit repo. Pull requests only build; pushes to `main` deploy to GitHub Pages.

One-time setup in the repository settings: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

### Custom domain mapmyenterprise.com

1. DNS at World4You (domain management of mapmyenterprise.com). Keep the `MX` record and the `mail` host as they are.

   | Host | Type | Value |
   | --- | --- | --- |
   | `@` | A | `185.199.108.153` |
   | `@` | A | `185.199.109.153` |
   | `@` | A | `185.199.110.153` |
   | `@` | A | `185.199.111.153` |
   | `@` | AAAA | `2606:50c0:8000::153` |
   | `@` | AAAA | `2606:50c0:8001::153` |
   | `@` | AAAA | `2606:50c0:8002::153` |
   | `@` | AAAA | `2606:50c0:8003::153` |
   | `www` | CNAME | `mapmyenterprise.github.io` |

   Remove the old apex `A` record that points to the World4You parking page.

2. Recommended: verify the domain for the organisation (**Organisation settings → Pages → Add a domain**) and add the `TXT` record GitHub shows. This prevents takeovers.
3. In this repository: **Settings → Pages → Custom domain** → `mapmyenterprise.com` → Save. Or:

   ```sh
   gh api -X PUT repos/mapmyenterprise/mapmyenterprise.github.io/pages -f cname=mapmyenterprise.com
   ```

4. When the DNS check passes and the certificate is issued (minutes to an hour), tick **Enforce HTTPS**.

Before switching DNS, fill in the imprint (`src/content/docs/project/imprint.md`, all `TODO(owner)` markers).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Texts are licensed CC BY 4.0, code Apache 2.0.
