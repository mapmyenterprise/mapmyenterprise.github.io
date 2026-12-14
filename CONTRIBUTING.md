# Contributing to the website

Thank you for improving mapmyenterprise.com.

- **Small fixes:** use the *Edit page* link at the bottom of any page, or open a pull request.
- **Docs about the toolkit:** keep them consistent with the [specification](https://github.com/mapmyenterprise/mapmyenterprise/blob/main/docs/spec.md). Commands, tool names and file formats must match it.
- **Generated pages** (catalogs, question catalogs, playbooks, toolkit reference, the SouthGate viewer) come from the [toolkit repository](https://github.com/mapmyenterprise/mapmyenterprise). Change them there.
- **Blog posts** go into `src/content/docs/blog/` with `title`, `date`, `authors`, `excerpt` and `tags` in the front matter.
- **Style:** English, sentence case headings, active voice, short sentences. Name roles, not people. Say "EDGY-compatible" and "Open Group Exchange Format (ArchiMate®)"; never use ArchiMate or TOGAF in a product name.
- **Privacy:** no analytics, no cookies, no external fonts, scripts or images. Everything is served from this domain.

Before opening a pull request:

```sh
npm ci
npm run build:full
node scripts/check-links.mjs
```

Sign off your commits under the [Developer Certificate of Origin](https://developercertificate.org): `git commit -s`.

Texts are licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), code [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0). The [code of conduct](https://github.com/mapmyenterprise/mapmyenterprise/blob/main/CODE_OF_CONDUCT.md) of the project applies.
