---
title: Minimal example
description: The smallest useful model, by hand, in five files. A good way to understand the format.
---

You do not need an agent to start. This minimal model has a manifest and four elements, and it validates.

## mme.yaml

```yaml
mme: "0.1"
name: Bakery map
organisation:
  name: Example Bakery
  industry: food production
  size: "12 employees"
  country: AT
occasion: baseline
language: en
created: 2026-12-14
```

## elements/goal/goal-fresh-every-morning.yaml

```yaml
id: goal-fresh-every-morning
type: goal
kind: goal
name: Fresh bread in every shop by 6 a.m.
kpi: Deliveries before 6:00 on 98 % of days
provenance:
  status: confirmed
  confidence: high
  source: Conversation with the owner, 2026-12-14
  by: human
```

## elements/capability/cap-baking.yaml

```yaml
id: cap-baking
type: capability
name: Baking
level: 1
assessment:
  maturity: 4
  importance: 5
  criticality: high
provenance:
  status: confirmed
  confidence: high
  source: Conversation with the owner, 2026-12-14
  by: human
relations:
  - type: contributes_to
    target: goal-fresh-every-morning
```

## elements/role/role-master-baker.yaml

```yaml
id: role-master-baker
type: role
name: Master baker
provenance:
  status: confirmed
  confidence: high
  source: Conversation with the owner, 2026-12-14
  by: human
relations:
  - type: responsible_for
    target: cap-baking
```

## elements/application/app-order-sheet.yaml

```yaml
id: app-order-sheet
type: application
name: Order spreadsheet
vendor: Microsoft
product_name: Excel
hosting: saas
disposition: tolerate
owner: role-master-baker
provenance:
  status: proposed
  confidence: medium
  source: Mentioned in passing, not yet checked
  by: agent
relations:
  - type: supports
    target: cap-baking
```

## Check it

:::note[Before the first npm release]
The npm package `mapmyenterprise` is published with the first npm release. Until then, clone the repository and use `node dist/mapmyenterprise.mjs` wherever this page says `npx -y mapmyenterprise`:

```sh
git clone https://github.com/mapmyenterprise/mapmyenterprise
node mapmyenterprise/dist/mapmyenterprise.mjs --help
```
:::

```sh
npx -y mapmyenterprise validate --model bakery-map
npx -y mapmyenterprise gaps --model bakery-map
```

`validate` passes. `gaps` reports one info gap: `app-order-sheet` is still `proposed` (`G08`). Confirm it, or ask your agent to, and the map is done, for a bakery.
