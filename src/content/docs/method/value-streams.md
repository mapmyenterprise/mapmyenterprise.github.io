---
title: 8 Value streams
description: The three to seven value streams that matter, in stages, linked to the capabilities they use.
---

**Skill:** `/mme-value-streams` · **Tools:** `mme_upsert`, `mme_link`, `mme_confirm`

## Goal

An end-to-end view of how value reaches customers, without BPMN depth: a few value streams, each with three to seven stages and the capabilities each stage uses.

## What the agent asks

- What are the most important things a customer gets from you, end to end? Order to delivery, request to offer, complaint to resolution?
- What triggers each one, and what value does the customer get at the end?
- What are the stages in between?
- Where does it get stuck most often?

## What it does

- Creates `value_stream` elements with `trigger`, `value` and `stages`.
- Links them to the capabilities they use (`uses`) and the goals they contribute to.
- Creates top-level processes only where they help, linked with `part_of`.

## Done when

The three to seven most important value streams have stages and are linked to capabilities (gap check `G07`). Stop there: more value streams rarely help a first map.
