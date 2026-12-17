---
title: 9 Review and output
description: Gap check, coverage, a confirmation round with the model owner, and the exports.
---

**Skill:** `/mme-review` · **Tools:** `mme_validate`, `mme_gaps`, `mme_status`, `mme_survey`, `mme_confirm`, `mme_export`

## Goal

A map the model owner can release for decisions, and the outputs the occasion calls for.

## What the agent does

1. Goes through `open-questions.md` with the people it names. For many questions, or people without an agent, it offers the [survey page](/start/survey/).
2. Runs `mme_validate` and fixes errors.
3. Runs `mme_gaps` and walks through them by severity: capability without application, application without owner, data without master system, high gaps between importance and maturity, unconfirmed or low-confidence proposals.
4. Shows coverage per facet and compares it with the occasion's depth.
5. Collects running initiatives and links them to what they change.
6. Holds a confirmation round with the model owner and sets released elements to `approved`.
7. Exports with `mme_export`:
   - the **Map Viewer** and a poster for the wall,
   - a **Markdown report** for the steering committee,
   - the **AI context pack** for other agents in the organisation,
   - an **Open Group Exchange Format** file for architects who work in Archi,
   - **CSV** for spreadsheets, **Mermaid** for wikis.

## Done when

No validation errors, no warnings the owner has not accepted, coverage meets the occasion, and the outputs are delivered. Commit and tag the model: `git tag map-v1`.

## After the first map

A map is only useful if it stays current. Re-run `/mapmyenterprise status` monthly, let the agent update the map from new documents, and review changes as pull requests.
