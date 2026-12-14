---
title: Catalogs
description: Capability catalogs, question catalogs and occasions. Open content under CC BY-SA 4.0 that anyone can extend.
---

Software is the smaller part of /mapmyenterprise. The larger part is content: catalogs that give the agent a good starting point and good questions. All catalogs live in the [`catalogs/`](https://github.com/mapmyenterprise/mapmyenterprise/tree/main/catalogs) folder of the toolkit and are licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

## Capability catalogs

A capability catalog is a reference map of what organisations in an industry need to be able to do, in up to three levels. The agent applies one or more catalogs in the [capability phase](/method/capabilities/) and tailors the result in the interview. Nothing from a catalog is ever `confirmed` without a person.

The **cross-industry** catalog covers what almost every organisation has: strategy, sales, service, procurement, finance, people, IT and so on. **Industry catalogs** extend it with what is specific, for example cold chain management in food wholesale or production planning in manufacturing.

The catalogs available in this build are listed in the sidebar under *Capability catalogs*. Each page shows the full tree and the command to apply it.

:::note[Before the first npm release]
The npm package `mapmyenterprise` is published with the first npm release. Until then, clone the repository and use `node dist/mapmyenterprise.mjs` wherever this page says `npx -y mapmyenterprise`:

```sh
git clone https://github.com/mapmyenterprise/mapmyenterprise
node mapmyenterprise/dist/mapmyenterprise.mjs --help
```
:::

```sh
npx -y mapmyenterprise catalog list
npx -y mapmyenterprise catalog apply cross-industry --max-level 2
```

The catalogs are original work. Public frameworks such as the APQC Process Classification Framework were an inspiration, not a source to copy.

## Question catalogs

One catalog per phase with the questions the agent may ask. Each question says why it is asked, which element types it feeds, from which depth onwards it is asked and when to skip it because the model already knows the answer. See *Question catalogs* in the sidebar.

```yaml
- id: q-identity-purpose
  text: In one sentence, why does the organisation exist beyond making money?
  why: Anchors goals and the value proposition.
  creates: [goal]
  depth: light
  occasions: [all]
  skip_if_exists: { type: goal, kind: purpose }
```

## Occasions

The occasion decides the depth per facet. See [Occasions](/concepts/occasions/) and the generated [Occasions and depth](/catalogs/questions/occasions/) table.

## Contribute a catalog

Industry catalogs are the most valuable contribution you can make, and you are named as an author. Missing today: public sector, healthcare, logistics service providers, retail, energy and utilities, construction, financial services. See [Contribute](/community/contribute/) for how.
