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
| `W001` | Duplicate relation: one relation per type and target; for `accesses` the mode states the strongest access |
| `W002` | Two elements of the same type have the same name |
| `W003` | `mode` set on a relation that is not `accesses` |
| `W004` | `owner` refers to an unknown element id |
| `W005` | A value-stream stage names a capability id that is not in the model |

## Gaps

| Code | Severity | Check |
| --- | --- | --- |
| `G01` | warning | Leaf capability without a supporting application or technology |
| `G02` | warning | Application without a business owner (`owner` field, or incoming `responsible_for` from an org unit or role; a vendor does not count) |
| `G03` | warning | Information object without a master system |
| `G04` | warning | Level-1 capability without a responsible unit, role or partner |
| `G05` | info | Capability not assessed: importance missing, or importance 3 or more and maturity missing |
| `G06` | info | Goal or outcome without anything contributing to it |
| `G07` | info | Value stream without stages or without used capabilities |
| `G08` | info | Element still `proposed` |
| `G09` | info | Application without `disposition` or `lifecycle` |
| `G10` | info | Product without an enabling capability |
| `G11` | info | Element without any relation, parent or child (purpose and principle goals excepted). Never add placeholder relations to silence it. |
| `G12` | warning | `proposed` element with `confidence: low` (catalog capabilities and initiatives in state `idea` excepted) |
| `G13` | warning | Capability with importance minus maturity of 2 or more and high criticality |
| `G14` | info | Capability with more than one responsible owner |
| `G15` | info | Element with outgoing relations proposed with `confidence: low` |
| `G16` | warning | Information object with more than one master system (a known conflict) |
| `G17` | info | Information object without a data owner (org unit, role, or a partner that governs the data such as a franchisor) |
| `G18` | info | Customer segment that uses no channel or no product |

Connection gaps (all except G05, G08 and G12–G18) feed the *connection* part of [coverage](/concepts/coverage/), once the model holds an element type that could close them. `mme_gaps` also returns `caveats` for checks that cannot be evaluated yet, for example G13 while maturity or criticality is missing. Not every gap must be closed: a capability can be consciously manual. Record the decision in the element's description or in the progress log.
