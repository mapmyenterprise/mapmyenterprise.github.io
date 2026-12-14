---
title: Occasions
description: The reason for mapping decides how deep each facet is surveyed. Six occasions are built in.
---

Nobody maps an enterprise for its own sake. There is always an occasion: a regulation, a new ERP, an acquisition. The occasion is set in `mme.yaml` during [init](/method/init/) and decides how deep the agent goes in each facet, which questions it asks and which outputs it produces.

## Built-in occasions

| Id | Occasion | Emphasis |
| --- | --- | --- |
| `baseline` | Baseline map | A balanced first map of the whole organisation |
| `nis2-dora` | NIS2 or DORA scoping | Critical services, applications, information, partners and their dependencies |
| `ai-adoption` | AI adoption | Capabilities, information objects and data quality, value streams where AI helps |
| `erp-replacement` | ERP replacement | Capabilities, processes, applications and interfaces, information and master data |
| `m-and-a` | Merger or acquisition | Capabilities and applications of both sides, overlaps, organisation |
| `reorganisation` | Reorganisation | Capabilities, organisation and ownership, value streams |

## Depth

Each occasion sets a depth per facet: `none`, `light`, `standard` or `deep`. Depth controls three things:

- which questions from the [question catalogs](/catalogs/) are asked (each question has a minimum depth),
- how many elements the facet needs for full presence in [coverage](/concepts/coverage/),
- whether the facet counts towards coverage at all (`none` does not).

The exact depth table for each occasion is generated from the catalog: [Occasions and depth](/catalogs/questions/occasions/).

## Playbooks

Some occasions come with a [playbook](/playbooks/): extra questions, things to emphasise and the outputs a client expects, for example a NIS2 scope statement or an ERP requirements view.
