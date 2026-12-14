---
title: 2 Research
description: The agent reads what already exists and turns it into proposals with sources.
---

**Skill:** `/mme-research` · **Tools:** `mme_upsert`, `mme_link`, `mme_search`, `mme_import`

## Goal

A first draft of the map from documents alone, so that interviews confirm and correct rather than start from zero.

## Inputs

Anything the organisation has: the public website, the annual or sustainability report, job postings, org charts, application lists, a CMDB or SSO export, licence lists, process documentation, strategy slides. Put local files into `sources/` in the model folder so their names can be cited.

## What the agent does

- Reads each source and extracts candidates for goals, customer segments, products, channels, org units, partners, applications and information objects.
- Saves them with `mme_upsert` as `proposed`, with the source and an honest confidence.
- Links what the source states explicitly, for example which product a capability enables.
- Imports lists with `mme_import`, first as a dry run, so duplicates and naming conflicts are visible.
- Does **not** invent capabilities from thin air. Capabilities come from the catalog in phase 4.

## Done when

Every available source has been read once, and the proposals are in the model. A typical result for a mid-sized company is 30 to 80 proposals.

## Tip

Ask the agent for a summary sorted by confidence. Low-confidence proposals are the agenda for the first interview.
