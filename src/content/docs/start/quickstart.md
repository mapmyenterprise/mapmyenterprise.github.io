---
title: Quickstart
description: From an empty folder to a first validated enterprise map and a Map Viewer in about fifteen minutes.
---

/mapmyenterprise runs inside the AI agent you already use. The agent follows the method in the skill, writes the model through the MCP server and keeps everything as YAML files in a folder you control.

## What you need

- An agent that supports [Agent Skills](https://agentskills.io): Claude Code, Codex, GitHub Copilot, Cursor, Gemini CLI and many more. Any MCP client works for the tools alone.
- [Node.js](https://nodejs.org) 22.18 or newer, for the MCP server and the command line tool.
- Git, so every change to the map is a reviewable diff.

## 1. Create a folder for the map

One map per organisation. The folder becomes the single source of truth.

```sh
mkdir acme-map && cd acme-map
git init
```

## 2. Install the skill and the MCP server

In **Claude Code**, add the plugin. It brings the skills and starts the MCP server for you:

```sh
/plugin marketplace add mapmyenterprise/mapmyenterprise
/plugin install mapmyenterprise@mapmyenterprise
```

For **any other agent**, let the toolkit copy the skills into your project and print the MCP configuration:

:::note[Before the first npm release]
The npm package `mapmyenterprise` is published with the first npm release. Until then, clone the repository and use `node dist/mapmyenterprise.mjs` wherever this page says `npx -y mapmyenterprise`:

```sh
git clone https://github.com/mapmyenterprise/mapmyenterprise
node mapmyenterprise/dist/mapmyenterprise.mjs --help
```
:::

```sh
npx -y mapmyenterprise setup --agent all
```

Details per agent: [Claude Code](/start/claude-code/), [other agents](/start/other-agents/), [MCP clients](/start/mcp-clients/).

## 3. Start the survey

```text
/mapmyenterprise init
```

The agent asks for the organisation, its size and the **occasion** that drives the map (NIS2 or DORA, AI adoption, ERP replacement, M&A, reorganisation or a baseline). The occasion decides how deep each facet is surveyed. The agent then writes `mme.yaml`.

## 4. Let it research, then confirm

Give the agent what you have: the website, an annual report, an org chart, an application list. In the research phase it reads them and saves elements as `proposed`, each with a source and a confidence. In the following phases it asks only what the documents could not answer, and you confirm or correct.

You can stop at any time. Progress lives in `mme.yaml`, so `/mapmyenterprise` picks up where you left off. Ask for the state at any point:

```text
/mapmyenterprise status
```

## 5. Check and export

Ask the agent to review the map. It runs the checks and writes the exports through the MCP server:

```text
/mapmyenterprise review
```

Or do it yourself on the command line:

```sh
npx -y mapmyenterprise validate
npx -y mapmyenterprise gaps
npx -y mapmyenterprise export --format all
```

Open `exports/viewer/index.html` in a browser: a capability map with heatmaps, an application list, the gaps and a poster view for printing. The other exports are described in [Exports](/reference/exports/).

## What you have now

```text
acme-map/
├── mme.yaml                 # organisation, occasion, progress
├── elements/                # one YAML file per element, with provenance
│   ├── capability/…
│   ├── application/…
│   └── …
└── exports/                 # generated: viewer, report, context pack, exchange format
```

Commit it. From here on every change is a diff that someone can review.

## Next steps

- Understand the [Minimal Valuable Map](/concepts/minimal-valuable-map/) and the [metamodel](/concepts/metamodel/).
- Walk through the [nine phases](/method/).
- Look at a finished map: [SouthGate Inc.](/examples/southgate/)
