---
title: SouthGate Inc.
description: A complete example map of a fictional B2B food wholesaler in Vienna, built in five days with /mapmyenterprise to decide where AI pays off first.
---

SouthGate Inc. is a **fictional** B2B food wholesaler in Vienna and the training company of the /mapmyenterprise community. It supplies retailers, restaurants and resellers with more than 500 products from 12 countries, ordered through a web shop and an app and delivered by its own fleet with a cold chain. All names, figures, interviews and decisions in this example are invented.

- [Open the SouthGate Map Viewer](/examples/southgate/viewer/)
- [Read how it was built, day by day](/examples/southgate/five-days/)
- [Browse the model files](https://github.com/mapmyenterprise/mapmyenterprise/tree/main/examples/southgate)

## At a glance

| | |
| --- | --- |
| Occasion | `ai-adoption`: where does AI pay off first, and what has to be fixed before? |
| Size | About 240 employees, 1,900 business customers |
| Elements | 163 across all 14 types: 64 capabilities, 19 applications, 12 information objects, 4 value streams and more |
| Relations | 305 across all 9 relation types |
| Status | 45 approved, 109 confirmed, 9 still proposed |
| Effort | 5 days, about 14 hours of client time in interviews and workshops |
| Catalogs | `cross-industry` and `wholesale-distribution` |

## How it was built

One consultant with an AI agent running the `/mapmyenterprise` skill and the MCP server. The agent wrote every change to the YAML files; the consultant reviewed them as Git commits at the end of each day.

| Day | Phases | What happened |
| --- | --- | --- |
| Monday | init, research | Kick-off with the CEO. The agent read the website, a company profile, the org chart and an SSO export and created 71 proposals, each with a source. |
| Tuesday | identity, capabilities | Purpose and measurable goals confirmed. In a three-hour workshop the catalogs were tailored to SouthGate's own capability map and assessed. |
| Wednesday | organisation, applications | Ownership per capability. The application list was imported with a dry run first, duplicates merged into aliases. |
| Thursday | information, value streams | Twelve core information objects with master systems, four value streams in stages. |
| Friday | review | Gap check, coverage, a walk through the open proposals with the board, exports. |

The full story with the agent's dialogues is on [SouthGate in five days](/examples/southgate/five-days/).

## What the map shows

- **Logistics is strong.** Route planning, last-mile delivery, cold chain and warehouse are at maturity 4. AI would only optimise at the margin there.
- **The largest gaps are in planning and data.** Demand and supply planning scores 2 of 5 against an importance of 5; shelf-life management, master data and data governance are just as weak. Food waste and personalisation both depend on them.
- **Data has no owner.** No role or unit is responsible for data and analytics, and the sales history has no master system. Both block every AI use case that learns from orders.
- **The ERP migration is the chance.** The new ERP replaces the old one by the end of 2027. Data ownership and master data rules decided now go straight into the migration.
- **A quick win nobody planned.** Manual order capture causes about one in five complaints. Reading e-mail orders with AI is a candidate for the next review.

## What the board decided

1. Start a **data foundation** programme in January 2027, owned by the head of IT and digital.
2. Start an **AI demand forecasting pilot** in February 2027, owned by a category manager.
3. Keep **personalised recommendations** as an idea until the sales history is consolidated.

The decisions are in the progress log of [`mme.yaml`](https://github.com/mapmyenterprise/mapmyenterprise/blob/main/examples/southgate/mme.yaml), and the initiatives are linked to the capabilities, applications and goals they change.

## Try it yourself

```sh
git clone https://github.com/mapmyenterprise/mapmyenterprise
cd mapmyenterprise
node dist/mapmyenterprise.mjs status --model examples/southgate
node dist/mapmyenterprise.mjs gaps   --model examples/southgate
node dist/mapmyenterprise.mjs export --model examples/southgate --format all
```

Or connect an agent to it and ask questions:

```sh
claude mcp add southgate -- node "$PWD/dist/mapmyenterprise.mjs" mcp --model "$PWD/examples/southgate"
```

- "Which capabilities have the largest gap between importance and maturity, and who owns them?"
- "What is affected if we switch off the forecast workbooks?"
- "Write a one-page brief for the AI demand forecasting pilot."

The example keeps realistic loose ends on purpose, so the gap check and the viewer have something to show. This example is also the subject of the first post in the series [A company in a week](/blog/a-company-in-a-week-1-southgate/).
