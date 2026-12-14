---
title: MCP tools
description: Reference for the 18 tools, 3 resources and per-phase prompts of the mapmyenterprise MCP server.
---

The server is called `mapmyenterprise`, uses the stdio transport and works on one model folder (see [MCP clients](/start/mcp-clients/) for how the folder is chosen). All tools return JSON as text. Tools that change the model write YAML files immediately and return the changed ids plus validation errors for those elements.

## Model

| Tool | Input | Result |
| --- | --- | --- |
| `mme_init` | `organisation` {`name`, `industry?`, `size?`, `country?`, `website?`}, `occasion?`, `name?`, `language?`, `catalogs?`, `overwrite?` | Creates `mme.yaml` and `elements/`. Refuses if `mme.yaml` exists unless `overwrite: true`. |
| `mme_status` | none | Manifest, counts per type and status, coverage per facet, top 10 gaps, phase progress, suggested next phase |
| `mme_progress` | `phase?`, `phase_status?`, `answered?` (question ids), `note?` | Updated progress in `mme.yaml` |

## Elements and relations

| Tool | Input | Result |
| --- | --- | --- |
| `mme_upsert` | `elements`: list of partial elements (`id` required; `type` and `name` required when creating), `merge?` (default `true`) | Created and updated ids, errors per element. Missing provenance defaults to `proposed`, `medium`, `by: agent`. |
| `mme_get` | `id` | The element plus its incoming relations |
| `mme_search` | `type?` (one or a list), `status?`, `text?`, `parent?`, `tag?`, `limit?` (default 50) | Matching elements: id, type, name, status, confidence, parent |
| `mme_delete` | `ids`, `cascade?` (default `false`) | Deleted ids. Without `cascade`, refuses when other elements still refer to them. |
| `mme_link` | `relations`: list of {`source`, `type`, `target`, `mode?`, `description?`, `provenance?`} | Added relations, and rejected ones with the reason |
| `mme_unlink` | `relations`: list of {`source`, `type`, `target`} | Removed relations |
| `mme_confirm` | `ids`, `status` (`confirmed`, `approved` or `proposed`), `source?`, `confidence?` | Updated ids. Sets `by: human` and today's date. |
| `mme_assess` | `assessments`: list of {`id`, `maturity?`, `importance?`, `criticality?`, `note?`} | Updated capability ids |

## Checks and queries

| Tool | Input | Result |
| --- | --- | --- |
| `mme_validate` | none | `{ valid, errors[], warnings[] }`, see [codes](/reference/validation/) |
| `mme_gaps` | `codes?`, `facet?`, `severity?` | Gaps `{code, severity, element, message}` and coverage per facet |
| `mme_impact` | `id`, `depth?` (default 3) | Elements reachable through relations and hierarchy, upstream and downstream, grouped by type |
| `mme_next_questions` | `phase?` (default: the current phase), `limit?` (default 5) | Open questions for the phase, filtered by occasion depth, answered questions and `skip_if_exists` |

## Catalogs, import and export

| Tool | Input | Result |
| --- | --- | --- |
| `mme_catalog` | `action`: `list`, `show` or `apply`; `catalog?`; `include?` (level-1 ids); `max_level?` (default 2) | A list, a tree, or the created capabilities. Applied capabilities are `proposed` with source `catalog:<id>@<version>` and a `catalog_ref`. Existing ids are skipped. |
| `mme_import` | `type` (default `application`), `csv` (text) or `path`, `mapping?` {column: field}, `dry_run?` (default `true`) | A plan or a result: create, update (matched by id, name or alias, ignoring case and punctuation) or skip |
| `mme_export` | `formats`: list of `markdown`, `context`, `archimate`, `csv`, `mermaid`, `html` or `all`; `out?` (default `<model>/exports`) | Paths of the written files. See [Exports](/reference/exports/). |

## Resources

| URI | Content |
| --- | --- |
| `mme://schema/element` | The JSON Schema for element files |
| `mme://model/manifest` | The model's `mme.yaml` |
| `mme://model/status` | The same summary as `mme_status` |

## Prompts

One prompt per phase, named `phase-<id>`: `phase-init`, `phase-research`, `phase-identity`, `phase-capabilities`, `phase-organisation`, `phase-applications`, `phase-information`, `phase-value-streams`, `phase-review`. Each returns the phase instructions together with the model's open questions for that phase.

## Example call

```json
{
  "name": "mme_upsert",
  "arguments": {
    "elements": [
      {
        "id": "app-webshop",
        "type": "application",
        "name": "Webshop",
        "vendor": "Shopware",
        "hosting": "saas",
        "provenance": {
          "status": "proposed",
          "confidence": "high",
          "source": "Website footer, read 2026-12-14"
        },
        "relations": [{ "type": "supports", "target": "cap-order-management" }]
      }
    ]
  }
}
```

## Generated reference

A reference generated from the source code, with every parameter, is kept in the toolkit repository: [docs/reference/mcp-tools.md](https://github.com/mapmyenterprise/mapmyenterprise/blob/main/docs/reference/mcp-tools.md). It is also shown under *From the toolkit repo* in the sidebar.
