---
title: 5 Organisation
description: Units, roles and partners, and who is accountable for which capability.
---

**Skill:** `/mme-organisation` · **Tools:** `mme_upsert`, `mme_link`, `mme_confirm`

## Goal

The organisation as far as decisions need it: legal entities, divisions and departments, the key roles, important partners, and **ownership** per capability.

## What the agent asks

- Which legal entities, divisions and locations are in scope?
- Which role is accountable for each level-1 capability? Who decides about changes to it?
- Which capabilities are performed fully or partly by partners?
- Which roles are hard to replace?

Roles, not names. The map records "Head of logistics", never a person's name.

## What it does

- Builds the org unit hierarchy with `parent`.
- Creates roles and links them to their unit with `part_of`.
- Links units, roles and partners to capabilities with `responsible_for`.

## Done when

Every level-1 capability has a responsible unit, role or partner (gap check `G04`), and important partners are in the map.
