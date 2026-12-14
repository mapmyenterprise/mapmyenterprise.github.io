---
title: The nine phases
description: How the /mapmyenterprise skill surveys an organisation in nine phases, and the three rules that apply in each.
---

The skill works in nine phases. Each phase can be called on its own, interrupted and resumed. Progress is stored in `mme.yaml` in the model folder, so the next session, a colleague or another agent continues where the last one stopped.

| # | Phase | Skill | Facets | Result |
| --- | --- | --- | --- | --- |
| 1 | [Init](/method/init/) | `/mme-init` | | `mme.yaml`: organisation, occasion, scope, catalogs |
| 2 | [Research](/method/research/) | `/mme-research` | all | Proposals from documents, each with a source |
| 3 | [Identity and experience](/method/identity/) | `/mme-identity` | identity, experience | Purpose, goals, customer segments, products, channels |
| 4 | [Capability map](/method/capabilities/) | `/mme-capabilities` | capabilities | L1 to L3 map, tailored and assessed |
| 5 | [Organisation](/method/organisation/) | `/mme-organisation` | organisation | Units, roles, partners, ownership per capability |
| 6 | [Applications and technology](/method/applications/) | `/mme-apps` | applications | Inventory mapped to capabilities, with APM status |
| 7 | [Information](/method/information/) | `/mme-information` | information | Core data, master systems, key flows |
| 8 | [Value streams](/method/value-streams/) | `/mme-value-streams` | value streams | The three to seven value streams that matter |
| 9 | [Review and output](/method/review/) | `/mme-review` | all, change | Gaps, coverage, confirmation round, exports |

The main skill `/mapmyenterprise` routes to the right phase on its own: it reads the progress, checks coverage and suggests what to do next.

## Three rules in every phase

1. **The agent proposes, a person confirms.** Elements arrive as `proposed`. Only a person's explicit answer makes them `confirmed`.
2. **Ask only what the documents cannot answer.** Before each question the agent checks the model and the sources. Questions in the catalogs carry `skip_if_exists` conditions for this.
3. **Every statement gets a source and a confidence.** No element without [provenance](/concepts/provenance/).

## Order and shortcuts

The order is a recommendation, not a constraint. Typical shortcuts:

- An application list is available on day one: run phase 6 early and let the agent propose capabilities from it.
- The occasion is NIS2: go deep on applications, information and partners, keep identity light.
- A workshop with management is scheduled: prepare phases 3 and 4 in research so the workshop only confirms and assesses.

## How the agent works in a phase

Under the hood, each phase follows the same loop with the [MCP tools](/reference/mcp-tools/):

1. `mme_status` to see where the map stands.
2. `mme_next_questions` for the phase, filtered by occasion, depth and what is already known.
3. Propose with `mme_upsert` and `mme_link`, citing the source.
4. Ask the person, then `mme_confirm` what they confirmed and correct the rest.
5. `mme_progress` to record answered questions and the phase status.
