---
title: 7 Information
description: The core data per capability, the system that masters it and the important flows.
---

**Skill:** `/mme-information` · **Tools:** `mme_upsert`, `mme_link`, `mme_impact`

## Goal

The handful of information objects that really matter (customer, order, article, supplier, employee, contract and a few industry-specific ones), their classification, and which system is the master for each.

## What the agent asks

- Which data would hurt most if it were wrong, lost or leaked?
- For each core object: which system is the master, which systems hold copies?
- Does it contain personal data? How confidential is it?
- Where is the same data maintained twice?

## What it does

- Creates information objects with `classification` and `personal_data`.
- Links applications to them with `accesses` and the right `mode`: `master`, `create`, `update` or `read`.
- Links capabilities to the data they create and use.
- Uses `mme_impact` to show what depends on a master system.

## Done when

Every information object has a master system (gap check `G03`), and personal or confidential data is classified.
