---
title: 6 Applications and technology
description: Import the application landscape, de-duplicate it, map it to capabilities and give it an APM status.
---

**Skill:** `/mme-apps` · **Tools:** `mme_import`, `mme_upsert`, `mme_link`, `mme_search`, `mme_confirm`

## Goal

An application inventory that is good enough for decisions: each application with an owner, a lifecycle, an APM disposition and the capabilities it supports.

## Inputs

Spreadsheets, CMDB exports, licence lists, SSO or identity provider app lists, cloud billing. Export them as CSV.

## What the agent does

1. Runs `mme_import` as a dry run with a column mapping, for example `System=name`, `Vendor=vendor`, `Owner=owner`. Matches by id, name and aliases, ignoring case and punctuation, so "SAP S/4" and "sap s4" become one.
2. Shows the plan (create, update, skip), then applies it.
3. Proposes `supports` relations from applications to capabilities, and asks to confirm them in batches per capability.
4. Asks for the disposition of each important application, using the TIME model:
   - `tolerate`: keep running, no investment,
   - `invest`: develop further,
   - `migrate`: move to another platform,
   - `eliminate`: retire.
5. Records hosting (`on_premise`, `private_cloud`, `public_cloud`, `saas`, `hybrid`) and, where relevant, the technology it runs on.

## Done when

Applications have owners (`G02`) and a disposition (`G09`), and leaf capabilities have supporting applications or are consciously manual (`G01`).
