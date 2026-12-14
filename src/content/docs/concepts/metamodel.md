---
title: The mme-core metamodel
description: 14 element types, 9 relation types, provenance on everything. The metamodel behind every map, with its mapping to the Open Group Exchange Format and EDGY.
---

`mme-core` is the metamodel of /mapmyenterprise. It is deliberately smaller than full enterprise architecture languages: 14 element types and 9 relation types. Technically it is a JSON Schema, and every model is a folder with one YAML file per element. The full contract is in the [specification](/reference/toolkit/specification/); the file format is described in [Model file format](/reference/file-format/).

## Element types

| Type | Id prefix | Facet | What it is |
| --- | --- | --- | --- |
| `goal` | `goal-` | identity | Purpose, goal or outcome (`kind`) |
| `capability` | `cap-` | capabilities | What the organisation is able to do, levels 1 to 3 |
| `value_stream` | `vs-` | value streams | End-to-end delivery of value, in stages |
| `process` | `proc-` | value streams | A top-level process, without BPMN depth |
| `customer_segment` | `seg-` | experience | A customer group or other external beneficiary |
| `product` | `prod-` | experience | A product or service offered |
| `channel` | `chan-` | experience | A way customers interact with the organisation |
| `org_unit` | `org-` | organisation | Legal entity, division, department, team or location |
| `role` | `role-` | organisation | A role or position, never a named person |
| `partner` | `partner-` | organisation | Supplier, service provider, alliance or regulator |
| `information_object` | `info-` | information | Core business data such as customer, order, article |
| `application` | `app-` | applications | An application or SaaS service |
| `technology` | `tech-` | applications | Platform, infrastructure, database, device |
| `initiative` | `init-` | change | A project, programme or epic that changes the map |

Every element has an `id`, a `name`, optional `description`, `owner`, `lifecycle` (`planned`, `active`, `phasing_out`, `retired`), `tags`, `links`, `aliases`, and a mandatory [`provenance`](/concepts/provenance/) block. Type-specific fields add what decisions need: the `level` and `assessment` of a capability, the `vendor`, `hosting` and `disposition` of an application, the `stages` of a value stream.

## Relation types

Relations are stored in the source element, so a change to one element is a change to one file.

| Relation | Meaning | Allowed from → to |
| --- | --- | --- |
| `responsible_for` | is accountable for | org unit, role, partner → capability, value stream, process, application, information object, product, channel, technology, initiative |
| `supports` | supports, automates | application, technology → capability, process, value stream |
| `uses` | uses, depends on | value stream, process → capability; customer segment → channel, product |
| `accesses` | creates, reads, updates or masters data (`mode`) | capability, process, value stream, application → information object |
| `contributes_to` | contributes to | capability, value stream, product, initiative → goal |
| `enables` | makes possible | capability → product, channel, customer segment |
| `runs_on` | is deployed on | application, technology → technology |
| `changes` | changes | initiative → any type except initiative |
| `part_of` | belongs to, across types | process → value stream; role → org unit |

Within one type, hierarchy uses the `parent` field: capabilities L1 to L3, org units, goals, processes, products, applications, technology and information objects.

## The capability is the anchor

```text
              goal  ◄── contributes_to ──  capability  ── enables ──►  product, channel, segment
                                               ▲  ▲  │
              org unit, role ─ responsible_for ┘  │  └─ accesses ──►  information object
                                                   │
         application, technology ── supports ──────┘ ◄── uses ── value stream, process
                                                   ▲
                                 initiative ── changes
```

Everything connects through capabilities. That makes the questions decision-makers ask answerable: which weak capabilities matter most, which applications support them, who owns them, what changes if we replace this system.

## Mapping to other languages

/mapmyenterprise is a survey method, not a notation. When you need a formal model, export it. The [Open Group Exchange Format export](/reference/exports/) opens in Archi and other tools that read the format. EDGY gives the human-centred view.

| mme-core | Open Group Exchange Format (ArchiMate®) | EDGY |
| --- | --- | --- |
| goal | Goal, Outcome | Purpose, Outcome |
| capability | Capability | Capability |
| value_stream | Value Stream | Journey (customer view) |
| process | Business Process | Process |
| customer_segment | Stakeholder | People |
| product | Product | Product |
| channel | Business Interface | Channel |
| org_unit | Business Actor | Organisation |
| role | Business Role | People |
| partner | Business Actor (external) | Organisation |
| information_object | Business Object | Object |
| application | Application Component | Asset |
| technology | System Software, Node, Device | Asset |
| initiative | Work Package | Activity |

In v0.1 the exporter writes all relations as named associations, which are always valid, and the `parent` hierarchy as composition. A semantic mapping of relations is planned for v0.2.

The mapping to ArchiMate 4 concept names is being checked against the final specification, since version 4 merged several concepts. /mapmyenterprise is EDGY-compatible; it is not made or endorsed by Intersection Group or The Open Group.
