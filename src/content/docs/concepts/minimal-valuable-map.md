---
title: Minimal Valuable Map
description: The idea behind /mapmyenterprise. As little model as possible, as much as decisions need.
---

A **Minimal Valuable Map (MVM)** is to enterprise architecture what a minimum viable product is to product development: the smallest model that still carries real decisions.

## Why minimal

Most enterprise models fail in one of two ways. Either they never get finished, because the metamodel asks for more than anyone can collect, or they get finished once and never touched again, because keeping them current costs more than they return.

An MVM avoids both:

- **Few element types.** [mme-core](/concepts/metamodel/) has 14 element types and 9 relation types. That covers strategy, customers, capabilities, organisation, applications, data, value streams and change, and nothing more.
- **Depth by occasion.** A NIS2 scoping needs deep application and information facets and light value streams. An AI adoption needs the opposite. The [occasion](/concepts/occasions/) decides.
- **Done means decision-ready.** A map is good enough when the people who must decide can trust it. [Coverage](/concepts/coverage/) and [provenance](/concepts/provenance/) make that visible.

## Why business first

Many EA tools start from the IT inventory. The questions a mid-sized company asks start somewhere else: which capabilities set us apart, which are weak, who owns them, what do our customers experience? /mapmyenterprise puts **capabilities** at the centre and connects everything through them:

- goals that capabilities contribute to,
- customer segments, products and channels they enable,
- org units and roles responsible for them,
- applications and technology that support them,
- information they create and use,
- value streams that use them,
- initiatives that change them.

## Why a map and not a repository

A repository stores what someone entered. A map is drawn for a purpose and shows what matters for it. The toolkit keeps a single model as YAML files in Git and draws many maps from it: a capability map with heatmaps, a poster, a Markdown report, an Open Group Exchange Format file for Archi, and an AI context pack that other agents in the organisation can read.

## What a week looks like

The working hypothesis, being tested in pilots in 2027: with a consultant or internal architect and access to a handful of people, a mid-sized company can be mapped in about five working days.

| Day | Focus |
| --- | --- |
| 1 | Init and research: the agent reads what exists and drafts proposals |
| 2 | Identity, experience and the capability map, in interviews with management |
| 3 | Organisation and ownership; application import and mapping |
| 4 | Information objects and the most important value streams |
| 5 | Review: gap check, confirmation round, exports, presentation |
