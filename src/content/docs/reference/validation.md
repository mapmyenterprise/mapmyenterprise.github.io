---
title: Validation and gap codes
description: Error, warning and gap codes reported by mme_validate, mme_gaps and the CLI.
---

`validate` checks whether the model is correct. `gaps` checks whether it is useful. Both are available as MCP tools (`mme_validate`, `mme_gaps`) and CLI commands.

## Errors

An error means the model is broken. `mapmyenterprise validate` exits with code 1.

| Code | Rule |
| --- | --- |
| `E001` | Element file does not match the JSON Schema |
| `E002` | Duplicate id |
| `E003` | Id prefix or file path does not match the type |
| `E004` | `parent` or relation `target` refers to an unknown id |
| `E005` | Relation type not allowed for this pair of source and target types |
| `E006` | `parent` has a different type |
| `E007` | Cycle in the `parent` hierarchy |
| `E008` | Capability level is not parent level + 1, or a level-1 capability has a parent |
| `E009` | `mme.yaml` is missing or invalid |

## Warnings

| Code | Rule |
| --- | --- |
| `W001` | Duplicate relation |
| `W002` | Two elements of the same type have the same name |
| `W003` | `mode` set on a relation that is not `accesses` |
| `W004` | `owner` refers to an unknown element id |

## Gaps

| Code | Severity | Check |
| --- | --- | --- |
| `G01` | warning | Leaf capability without a supporting application or technology |
| `G02` | warning | Application without an owner (`owner` field or incoming `responsible_for`) |
| `G03` | warning | Information object without a master system |
| `G04` | warning | Level-1 capability without a responsible unit, role or partner |
| `G05` | info | Capability not assessed |
| `G06` | info | Goal or outcome without anything contributing to it |
| `G07` | info | Value stream without stages or without used capabilities |
| `G08` | info | Element still `proposed` |
| `G09` | info | Application without `disposition` or `lifecycle` |
| `G10` | info | Product without an enabling capability |
| `G11` | warning | Element without any relation, parent or child (purpose goals excepted) |
| `G12` | warning | `proposed` element with `confidence: low` |
| `G13` | warning | Capability with importance minus maturity of 2 or more and high criticality |

Gaps feed the *connection* part of [coverage](/concepts/coverage/). Not every gap must be closed: a capability can be consciously manual. Record the decision in the element's description or in the progress log.
