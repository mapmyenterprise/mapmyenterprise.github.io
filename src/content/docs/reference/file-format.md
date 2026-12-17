---
title: Model file format
description: The folder layout, the manifest mme.yaml and the element files of a /mapmyenterprise model.
---

A model is a folder, usually a Git repository. Files are UTF-8 YAML, one element per file. The authoritative definition is the JSON Schema in the toolkit repository and the [specification](/reference/toolkit/specification/).

## Folder layout

```text
acme-map/
├── mme.yaml                    # manifest: organisation, occasion, progress
├── elements/
│   ├── goal/goal-grow-export.yaml
│   ├── capability/cap-order-management.yaml
│   ├── application/app-erp.yaml
│   └── …                       # one folder per element type
├── open-questions.md           # optional: questions for people and their answers
├── sources/                    # optional: documents the agent read
├── survey/                     # optional: answers from the survey page; usually git-ignored
└── exports/                    # generated; usually git-ignored
```

- The path is `elements/<type>/<id>.yaml`. The folder and the id prefix must match the `type`.
- Relations are stored in the source element. There is no separate relations file.
- Ids match `^[a-z][a-z0-9]*(-[a-z0-9]+)+$`, have at most 80 characters, start with the type prefix and never change. Rename the `name`, not the id.

## The manifest

```yaml
mme: "0.1"
name: ACME Enterprise Map
organisation:
  name: ACME GmbH
  industry: manufacturing
  size: "about 400 employees"
  country: AT
  website: https://acme.example
occasion: erp-replacement
language: en
description: Basis for the ERP selection in 2027.
catalogs: [cross-industry, manufacturing]
progress:
  phases:
    init: done
    research: done
    identity: in_progress
  answered_questions: [q-init-occasion]
  log:
    - at: 2026-12-14
      note: Scope limited to the Austrian entity.
created: 2026-12-14
updated: 2026-12-14
```

Phase status values: `not_started`, `in_progress`, `done`, `skipped`.

## An element

```yaml
id: app-erp
type: application
name: ERP
description: Order processing, purchasing, inventory and accounting.
aliases: [Navision, NAV 2018]
owner: role-head-of-finance
lifecycle: phasing_out
vendor: Microsoft
product_name: Dynamics NAV 2018
hosting: on_premise
disposition: migrate
users: 180
provenance:
  status: confirmed
  confidence: high
  source: Application list (sources/apps.csv), confirmed by the head of IT on 2026-12-11
  by: human
  updated: 2026-12-11
relations:
  - type: supports
    target: cap-order-management
  - type: accesses
    target: info-article
    mode: master
  - type: runs_on
    target: tech-windows-server
```

## Common fields

| Field | Required | Notes |
| --- | --- | --- |
| `id`, `type`, `name` | yes | |
| `description` | no | One to three sentences |
| `aliases` | no | Other names, used to de-duplicate imports |
| `parent` | no | Same-type hierarchy |
| `owner` | no | A role or unit id, or free text |
| `lifecycle` | no | `planned`, `active` (default), `phasing_out`, `retired` |
| `tags`, `links` | no | Lists of strings |
| `extra` | no | Your own properties. The toolkit never interprets them. |
| `provenance` | yes | See [provenance](/concepts/provenance/) |
| `relations` | no | See the [metamodel](/concepts/metamodel/) |

Unknown top-level fields are a validation error. Put custom data into `extra`.

## Type-specific fields

| Type | Fields |
| --- | --- |
| goal | `kind` (`purpose`, `goal`, `outcome`), `kpi`, `horizon` |
| capability | `level` (1 to 3, required), `assessment`, `catalog_ref` |
| value_stream | `stages` (list of `name`, `description`), `trigger`, `value` |
| process | `kind` (`core`, `management`, `support`) |
| customer_segment | `kind` (`b2b`, `b2c`, `public`, `internal`) |
| product | `kind` (`product`, `service`, `digital`) |
| channel | `kind` (`digital`, `physical`, `personal`, `partner`) |
| org_unit | `kind` (`legal_entity`, `division`, `department`, `team`, `location`), `headcount` |
| partner | `kind` (`supplier`, `service_provider`, `alliance`, `regulator`, `other`) |
| information_object | `classification` (`public`, `internal`, `confidential`, `secret`), `personal_data` |
| application | `vendor`, `product_name`, `hosting`, `disposition` (`tolerate`, `invest`, `migrate`, `eliminate`), `users`, `annual_cost` |
| technology | `kind` (`platform`, `infrastructure`, `database`, `middleware`, `device`, `network`, `other`), `vendor`, `version` |
| initiative | `kind` (`project`, `programme`, `epic`), `state` (`idea`, `planned`, `running`, `done`, `stopped`), `start`, `end` |

## Why files

- **Diffs.** Every change is visible in a pull request.
- **Any tool.** An agent, a script or a person with a text editor can read and write it.
- **No lock-in.** If you stop using /mapmyenterprise tomorrow, your map is still there.
