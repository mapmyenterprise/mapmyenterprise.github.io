---
title: 4 Capability map
description: Start from a catalog, tailor it to levels 1 to 3 and assess maturity, importance and criticality.
---

**Skill:** `/mme-capabilities` · **Tools:** `mme_catalog`, `mme_upsert`, `mme_assess`, `mme_survey`, `mme_confirm`, `mme_link`

## Goal

A capability map at levels 1 and 2, with level 3 where the occasion needs it, assessed for [maturity, importance and criticality](/concepts/assessment/).

## What the agent does

1. Applies the cross-industry catalog and the industry catalog with `mme_catalog` (`action: apply`, `max_level: 2`). Capabilities arrive as `proposed`, with the catalog as source.
2. Walks through the level-1 capabilities with you. For each: does this apply to us, what do we call it, what is missing?
3. Removes what does not apply, renames to the organisation's language, adds what is specific to it.
4. Assesses level-2 capabilities with the owner: maturity, importance, criticality, and a note with the reason. Without a workshop, each head can rate their own area on the [survey page](/start/survey/).
5. Links capabilities to the goals they contribute to and the products they enable.

## Questions it asks

- Which of these capabilities would a customer notice first if they failed?
- Where do you do something better than your competitors? Where worse?
- Which capabilities are you planning to build, outsource or stop?

## Done when

All level-1 capabilities are confirmed, level-2 capabilities are assessed, and the important ones are linked to goals. Gap checks `G05` and `G13` show what is left.

Catalogs: [Capability catalogs](/catalogs/).
