---
title: CLI and Docker
description: The mapmyenterprise command line tool for validation, gap checks, catalogs, imports and exports, plus the Docker image.
---

The npm package `mapmyenterprise` contains the command line tool and the MCP server. You do not need the CLI to map an organisation with an agent, but it is handy for checks in CI, for exports and for scripting.

## Run it

:::note[Before the first npm release]
The npm package `mapmyenterprise` is published with the first npm release. Until then, clone the repository and use `node dist/mapmyenterprise.mjs` wherever this page says `npx -y mapmyenterprise`:

```sh
git clone https://github.com/mapmyenterprise/mapmyenterprise
node mapmyenterprise/dist/mapmyenterprise.mjs --help
```
:::

```sh
npx -y mapmyenterprise --help
```

Or install it globally; then `mme` works as a short alias:

```sh
npm install -g mapmyenterprise
mme status
```

## Common tasks

```sh
mapmyenterprise init --org "ACME GmbH" --industry manufacturing --occasion erp-replacement
mapmyenterprise status
mapmyenterprise validate                 # exit code 1 on errors: use it in CI
mapmyenterprise gaps
mapmyenterprise catalog list
mapmyenterprise catalog apply cross-industry --max-level 2
mapmyenterprise import sources/apps.csv --type application --map "System=name" --map "Vendor=vendor"
mapmyenterprise import sources/apps.csv --type application --map "System=name" --apply
mapmyenterprise export --format all
```

All commands are listed in the [CLI reference](/reference/cli/).

## Check the map in CI

Because the model is plain files, you can validate every pull request. A GitHub Actions job:

```yaml
name: map
on: [pull_request]
jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22 }
      - run: npx -y mapmyenterprise validate
      - run: npx -y mapmyenterprise gaps
```

## Docker

```sh
docker run -i --rm -v "$PWD:/model" ghcr.io/mapmyenterprise/mapmyenterprise
```

The container starts the MCP server on the model mounted at `/model`. Use it wherever an MCP client expects a command, see [MCP clients](/start/mcp-clients/).

## From source

```sh
git clone https://github.com/mapmyenterprise/mapmyenterprise
cd mapmyenterprise
node dist/mapmyenterprise.mjs --help
```

`dist/mapmyenterprise.mjs` is a single bundled file with no runtime dependencies, so a clone is enough.
