---
title: CLI
description: Reference for the mapmyenterprise command line tool (alias mme).
---

The npm package `mapmyenterprise` installs two binaries: `mapmyenterprise` and its alias `mme`. Commands that work on a model accept `--model <dir>`; without it, the model folder is resolved like the MCP server does: `MME_MODEL_DIR`, then the nearest parent folder with an `mme.yaml`, then the working directory.

## Commands

```text
mapmyenterprise init [dir] --org <name> [--industry] [--size] [--country] [--website] [--occasion] [--catalog <id>...] [--force]
mapmyenterprise status [--model dir] [--json]
mapmyenterprise validate [--model dir] [--json]
mapmyenterprise gaps [--model dir] [--json]
mapmyenterprise catalog list | show <id> | apply <id> [--max-level 2] [--include cap-a,cap-b]
mapmyenterprise import <file.csv> [--type application] [--map "Column=field"...] [--source <text>] [--apply]
mapmyenterprise export [--format all|markdown,context,archimate,csv,mermaid,html] [--out dir]
mapmyenterprise mcp [--model dir]
mapmyenterprise setup [--agent claude-code|codex|cursor|copilot|gemini|all] [--global] [--dry-run]
mapmyenterprise --version | --help
```

| Command | What it does |
| --- | --- |
| `init` | Creates `mme.yaml` and `elements/` in `dir` (default: the working directory). `--force` overwrites an existing `mme.yaml` and keeps the elements. |
| `status` | Counts, coverage per facet, phase progress and the suggested next phase |
| `validate` | Schema and rule checks. Exit code 1 on errors, so it works in CI. |
| `gaps` | Gap checks `G01` to `G13` and coverage |
| `catalog` | Lists, shows or applies capability catalogs |
| `import` | Imports a CSV. Dry run by default; `--apply` writes. `--map` maps a column to a field (`ignore` drops it), `--source` sets the provenance source. |
| `export` | Writes exports to `exports/` or `--out` (relative to the model folder). `--format` takes a comma-separated list or `all`. |
| `mcp` | Starts the MCP server on stdio |
| `setup` | Copies the skills to the agent's skill folder (default agent `claude-code`) and prints the MCP configuration |

`--json` prints machine-readable output for scripts. Every command has `--help`.

## Examples

```sh
# New map for an ERP replacement, starting from two catalogs
mapmyenterprise init acme-map --org "ACME GmbH" --industry manufacturing \
  --occasion erp-replacement --catalog cross-industry --catalog manufacturing

# Import an application list, look at the plan, then apply it
mapmyenterprise import sources/apps.csv --type application \
  --map "System=name" --map "Manufacturer=vendor" --map "Responsible=owner"
mapmyenterprise import sources/apps.csv --type application \
  --map "System=name" --map "Manufacturer=vendor" --map "Responsible=owner" --apply

# Everything for the steering committee
mapmyenterprise export --format all --out ../deliverables/acme
```

## Generated reference

A reference generated from the source code, with every parameter, is kept in the toolkit repository: [docs/reference/cli.md](https://github.com/mapmyenterprise/mapmyenterprise/blob/main/docs/reference/cli.md). It is also shown under *From the toolkit repo* in the sidebar.
