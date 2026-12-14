---
title: 1 Init
description: Set up the model folder, the organisation, the occasion and the catalogs.
---

**Skill:** `/mme-init` (or `/mapmyenterprise init`) · **Tools:** `mme_init`, `mme_catalog`, `mme_progress`

## Goal

A model folder with an `mme.yaml` that says whose map this is, why it is being made and which catalogs it starts from.

## What the agent asks

- The organisation's name, industry, size, country and website.
- **The occasion.** This is the most important question of the whole survey: NIS2 or DORA, AI adoption, ERP replacement, M&A, reorganisation, or a baseline map. See [occasions](/concepts/occasions/).
- The scope: the whole group, one legal entity, one country, one division?
- Who the model owner is (a role), and who is available for interviews.
- Which documents exist: website, annual report, org chart, application list, CMDB export, process maps.

## What it does

- `mme_init` creates `mme.yaml` and the `elements/` folder.
- `mme_catalog` with `action: list` shows the capability catalogs; the agent picks the cross-industry catalog plus an industry catalog if one fits.
- It records the scope decision in the progress log and marks `init` as done.

## Done when

`mme.yaml` exists, the occasion is set, and you know which documents and people the next phases will use.

Questions for this phase: [Questions: init](/catalogs/questions/init/).
