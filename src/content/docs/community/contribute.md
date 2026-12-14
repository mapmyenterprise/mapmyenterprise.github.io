---
title: Contribute
description: Five ways to contribute to /mapmyenterprise, from showing your map to changing the core, and how pull requests work.
---

You do not need to write code to make /mapmyenterprise better. The most valuable contributions are content. The paths below go from low effort to high.

## 1. Show your map

Share an anonymised map in [Show and tell](https://github.com/mapmyenterprise/mapmyenterprise/discussions) or submit it to the [showcase](/community/showcase/). Even a screenshot of the Map Viewer with two sentences on what you learned helps others.

## 2. Improve questions, terms and translations

The [question catalogs](/catalogs/) decide what the agent asks. If a question confused an interviewee, or a better one got you further, open a pull request on the YAML file or describe it in Discussions. The same goes for capability names and descriptions.

## 3. Contribute an industry catalog or playbook

An industry catalog extends the cross-industry catalog with what is specific to your industry. You are named as author in the file and on the website.

:::note[Before the first npm release]
The npm package `mapmyenterprise` is published with the first npm release. Until then, clone the repository and use `node dist/mapmyenterprise.mjs` wherever this page says `npx -y mapmyenterprise`:

```sh
git clone https://github.com/mapmyenterprise/mapmyenterprise
node mapmyenterprise/dist/mapmyenterprise.mjs --help
```
:::

1. Open a thread in Discussions with the industry and a level-1 outline, so nobody duplicates work.
2. Copy an existing industry catalog in `catalogs/capabilities/` as a template.
3. Write original names and descriptions. Do not copy from proprietary frameworks.
4. Run `npx -y mapmyenterprise catalog show <id>` to check the tree.
5. Open a pull request.

Playbooks work the same way in `catalogs/playbooks/`.

## 4. Build an exporter or integration

Exporters read the model and write another format. Wanted: EDGY diagrams, Excel workbooks with formatting, PlantUML, imports from common EA and IT management tools. Read the [specification](/reference/toolkit/specification/) and the existing exporters, then open an issue to agree on the approach.

## 5. Core contributions

Changes to the skill, the schema or the MCP server affect every user. Please open an issue or a discussion first. Schema changes need a change to the specification in the same pull request.

## How pull requests work

- Fork, branch, commit, open a pull request against `main`.
- **Sign off every commit** under the [Developer Certificate of Origin](https://developercertificate.org): `git commit -s`. There is no CLA.
- CI must pass: build, tests, validation of the catalogs and the examples.
- Code is licensed Apache 2.0, catalogs CC BY-SA 4.0, documentation CC BY 4.0. By contributing you agree your contribution is licensed the same way.

The full guide is in [CONTRIBUTING.md](https://github.com/mapmyenterprise/mapmyenterprise/blob/main/CONTRIBUTING.md).

## This website

The website lives in its own repository, [mapmyenterprise/mapmyenterprise.github.io](https://github.com/mapmyenterprise/mapmyenterprise.github.io). Every page has an *Edit page* link at the bottom.
