---
title: Exports
description: The Map Viewer, the Markdown report, the AI context pack, the Open Group Exchange Format file, CSV and Mermaid.
---

One model, many views. All exports are generated from the YAML files and written to `exports/` (or `--out`).

```sh
mapmyenterprise export --format all
```

| Format | Files | For |
| --- | --- | --- |
| `html` | `viewer/index.html` | Everyone: the **Map Viewer** |
| `markdown` | `report.md` | Steering committees, wikis, pull request reviews |
| `context` | `context/enterprise-context.md`, `context/enterprise-context.json` | Other AI agents in the organisation |
| `archimate` | `archimate/model.xml` | Architects working in Archi or other modelling tools |
| `csv` | `csv/elements.csv`, `csv/relations.csv` | Spreadsheets |
| `mermaid` | `mermaid/capability-map.mmd`, `mermaid/overview.mmd` | Markdown renderers, GitHub, wikis |

## Map Viewer

A single self-contained HTML file: no server, no external requests, nothing leaves the machine. It shows:

- the capability map with heatmaps for maturity, importance, criticality, gap and status,
- details per capability: description, provenance, supporting applications, owners, data,
- the application list with lifecycle and disposition,
- information objects and value streams,
- gaps and coverage,
- a poster view for printing.

See it on the example: [SouthGate Map Viewer](/examples/southgate/viewer/).

## Markdown report

A readable report: summary, coverage, one section per facet with tables, and the gaps at the end. Paste it into a wiki or attach it to a steering committee invitation.

## AI context pack

The map becomes the memory other agents work from. The pack contains a compact narrative (`enterprise-context.md`) and the full model as JSON (`enterprise-context.json`):

```json
{
  "mme": "0.1",
  "generated_at": "2026-12-14T20:00:00Z",
  "generator": "mapmyenterprise 0.1.0",
  "model": { "name": "…", "organisation": { "name": "…", "industry": "…" }, "occasion": "ai-adoption" },
  "elements": [
    { "id": "cap-order-management", "type": "capability", "name": "Order management",
      "parent": "cap-customers-and-sales", "level": 2,
      "assessment": { "maturity": 3, "importance": 5, "criticality": "high" },
      "status": "confirmed", "confidence": "high", "source": "…", "fields": {} }
  ],
  "relations": [ { "source": "app-webshop", "type": "supports", "target": "cap-order-management", "status": "confirmed" } ],
  "coverage": { "overall": 72, "facets": { "capabilities": { "score": 80, "elements": 42, "confirmed": 30, "depth": "standard" } } },
  "gaps": [ { "code": "G01", "severity": "warning", "element": "cap-returns", "message": "…" } ]
}
```

Put the Markdown file into the context of a company assistant, a coding agent or a project agent, and it knows the organisation's capabilities, systems, owners and data.

## Open Group Exchange Format

`archimate/model.xml` uses the Open Group Exchange Format and opens in [Archi](https://www.archimatetool.com) and other tools that read it. It contains one capability map view.

| mme-core | Exchange format type |
| --- | --- |
| goal (purpose, goal) / goal (outcome) | `Goal` / `Outcome` |
| capability | `Capability` |
| value_stream | `ValueStream` |
| process | `BusinessProcess` |
| customer_segment | `Stakeholder` |
| product | `Product` |
| channel | `BusinessInterface` |
| org_unit, partner | `BusinessActor` |
| role | `BusinessRole` |
| information_object | `BusinessObject` |
| application | `ApplicationComponent` |
| technology | `SystemSoftware` (`device` → `Device`, `infrastructure` and `network` → `Node`) |
| initiative | `WorkPackage` |

`parent` becomes a composition. In v0.1 every relation is exported as a named association, with the mme relation type as its name, so the file is always valid. Provenance, assessment and type-specific fields become properties. A semantic mapping of relations is planned for v0.2.

ArchiMate® is a registered trademark of The Open Group. Commercial use of the language may require a licence from The Open Group.

## CSV

UTF-8 with byte order mark, comma-separated, RFC 4180 quoting, so spreadsheets open it with umlauts intact. `elements.csv` has one row per element, `relations.csv` one row per relation.

## Mermaid

`capability-map.mmd` draws the capability hierarchy, `overview.mmd` the main relations. GitHub and many wikis render Mermaid directly.
