---
title: MCP tools
description: Reference for the 19 tools, 3 resources and per-phase prompts of the mapmyenterprise MCP server.
---

The server is called `mapmyenterprise`, uses the stdio transport and works on one model folder (see [MCP clients](/start/mcp-clients/) for how the folder is chosen). All tools return JSON as text. Tools that change the model write YAML files immediately and return the changed ids plus validation errors for those elements.

## Model

| Tool | Input | Result |
| --- | --- | --- |
| `mme_init` | `organisation` {`name`, `industry?`, `size?`, `country?`, `website?`, `markets?`, `source?`, `confidence?`}, `engagement?` {sponsor, decisions, deadline, scope, confirmers, interviewees}, `occasion?`, `name?`, `language?`, `catalogs?`, `overwrite?` | Creates `mme.yaml` and `elements/` with init `in_progress`. Refuses if `mme.yaml` exists unless `overwrite: true`. |
| `mme_status` | none | Manifest, counts per type and status, coverage per facet, top 10 gaps, phase progress, suggested next phase. With an `open-questions.md`: `open_questions` {`open`, `answers_to_work_in`}, the answers people gave that are not in the map yet. In a folder without a map: `initialised: false`. |
| `mme_progress` | `phase?`, `phase_status?` (`not_started`, `in_progress`, `ready_for_review`, `done`, `skipped`), `answered?`, `partly_answered?` (id → what is missing), `note?`, `engagement?`, `organisation?`, `open_questions?` (list of {`phase`, `text`, `to?`, `why?`, `proposal?`, `options?`}) | Updated progress, engagement and organisation facts; `recent_log` (last three entries) and `log_entries`; ids of added open questions. Open questions are appended to `open-questions.md` under their phase, numbered INIT-1, RES-1, …; a `proposal` is offered on the survey page for one-click agreement. |

## Elements and relations

| Tool | Input | Result |
| --- | --- | --- |
| `mme_upsert` | `elements`: list of partial elements (`id` required; `type` and `name` required when creating), `merge?` (default `true`) | Created and updated ids, errors per element. Missing provenance defaults to `proposed`, `medium`, `by: agent`. |
| `mme_get` | `id`, or `ids` (up to 50) | The element, its outgoing relations (with importance and maturity of used capabilities), incoming relations and children. With `ids`: `{elements, unknown}`. |
| `mme_search` | `type?` (one or a list), `status?`, `text?`, `parent?`, `tag?`, `limit?` (default 50) | Matching elements: id, type, name, status, confidence, parent |
| `mme_delete` | `ids`, `cascade?` (default `false`) | Deleted ids. Without `cascade`, refuses when other elements still refer to them. |
| `mme_link` | `relations`: list of {`source`, `type`, `target`, `mode?`, `description?`, `provenance?`} | One line per added, updated, changed (`mode_changed`, with the previous mode) or present relation, and rejected ones with the reason. Linking again with another access mode changes the mode; linking an existing relation with new provenance or description updates it in place. |
| `mme_unlink` | `relations`: list of {`source`, `type`, `target`, `mode?`} | Removed relations; with `mode`, only that access mode |
| `mme_confirm` | `ids`, `status` (`confirmed`, `approved` or `proposed`), `source?`, `confidence?`, `include_relations?` | Updated ids. Sets `by: human` and today's date; with `include_relations`, also on the outgoing relations. |
| `mme_assess` | `assessments`: list of {`id`, `maturity?`, `importance?`, `criticality?`, `note?`, `confidence?`, `source?`} | Updated capability ids |

## Checks and queries

| Tool | Input | Result |
| --- | --- | --- |
| `mme_validate` | none | `{ valid, errors[], warnings[] }`, see [codes](/reference/validation/) |
| `mme_gaps` | `codes?`, `facet?`, `severity?` | Gaps `{code, severity, element, message}` and coverage per facet |
| `mme_impact` | `id`, `depth?` (default 3) | Elements reachable through relations and hierarchy, upstream and downstream, grouped by type |
| `mme_next_questions` | `phase?` (default: the current phase), `limit?` (default 5) | Open questions for the phase, filtered by occasion depth and answered questions. A question is skipped by `skip_if_exists` only when a matching element is confirmed; otherwise it stays open with the `proposals` to confirm. A question answered on the survey page comes with `recorded_answers` and is not to be asked again. |

## Catalogs, import and export

| Tool | Input | Result |
| --- | --- | --- |
| `mme_catalog` | `action`: `list`, `show`, `apply` or `playbook`; `catalog?` (catalog or playbook id); `include?` (capability ids of any level, with their subtrees); `parents?` (catalog id → capability in the model to place it under); `max_level?` (default 2) | A list, a tree, the created capabilities, or the occasion's playbook. Applied capabilities are `proposed`, `confidence: low`, with source `catalog:<id>@<version>` and a `catalog_ref`. Existing ids are skipped; `unplaced` lists `parents` entries that could not be placed. |
| `mme_import` | `type` (default `application`), `csv` (text) or `path`, `mapping?` {column: field}, `dry_run?` (default `true`) | A plan or a result: create, update (matched by id, name or alias, ignoring case and punctuation) or skip |
| `mme_export` | `formats`: list of `markdown`, `context`, `archimate`, `csv`, `mermaid`, `html` or `all`; `out?` (default `<model>/exports`) | Paths of the written files. See [Exports](/reference/exports/). |

## Survey page

| Tool | Input | Result |
| --- | --- | --- |
| `mme_survey` | `action`: `open`, `page`, `answers`, `import` or `close`; `phase?`, `to?`, `only?` (`questions`, `ratings`), `include?` (capability ids with their subtrees), `max_level?` (default 2), `all?`, `proposals?` (list of {`id`, `proposal?`, `options?`} for questions already in `open-questions.md`), `file?`, `by?`, `dry_run?` (default `true`) | `open`: the address of the page on this computer. `page`: the path of one HTML file to send. `answers`: how far the person is. `import`: a plan or a result; ratings are written, answers recorded in `open-questions.md` for the agent to work in. See [Survey page](/start/survey/). |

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

A reference generated from the source code, with every parameter, is kept in the toolkit repository: [docs/reference/mcp-tools.md](https://github.com/mapmyenterprise/mme/blob/main/docs/reference/mcp-tools.md). It is also shown under *From the toolkit repo* in the sidebar.
