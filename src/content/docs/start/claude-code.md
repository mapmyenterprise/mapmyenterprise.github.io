---
title: Claude Code
description: Install /mapmyenterprise in Claude Code as a plugin with the bundled MCP server, or as standalone skills.
---

There are two ways to use /mapmyenterprise in Claude Code. Both give you the same command, `/mapmyenterprise`, the same phase skills such as `/mme-capabilities`, and the same MCP tools. The plugin is the easiest.

| | Plugin | Standalone skills |
| --- | --- | --- |
| Install | Two commands in Claude Code | `npx -y mapmyenterprise setup` and `claude mcp add` |
| Skills live in | The plugin | The project's `.claude/skills/` (or `~/.claude/skills/`) |
| MCP server | Started by the plugin, no install step | Added with `claude mcp add` |
| Updates | Through the plugin marketplace | Run `setup` again |

## Option A: plugin

The repository [mapmyenterprise/mapmyenterprise](https://github.com/mapmyenterprise/mapmyenterprise) is a plugin marketplace with one plugin. In Claude Code:

```sh
/plugin marketplace add mapmyenterprise/mapmyenterprise
/plugin install mapmyenterprise@mapmyenterprise
```

Or from a shell, for example to install it for one project only:

```sh
claude plugin marketplace add mapmyenterprise/mapmyenterprise
claude plugin install mapmyenterprise@mapmyenterprise --scope project
```

The plugin contains:

- the main skill `/mapmyenterprise` and one skill per phase, such as `/mme-capabilities`;
- the MCP server `mapmyenterprise`, started with the Node.js bundle inside the plugin (`node ${CLAUDE_PLUGIN_ROOT}/dist/mapmyenterprise.mjs mcp`). Nothing else to install.

Plugin skills also have a fully qualified name, `/mapmyenterprise:mapmyenterprise`. You only need it if another plugin uses the same command name.

The plugin needs no npm package: the MCP server is bundled with it.

## Option B: standalone skills and MCP server

Use this if you want the skills inside the project repository, for example to share a pinned version with your team. Copy the skills into the project's `.claude/skills/` folder:

:::note[Before the first npm release]
The npm package `mapmyenterprise` is published with the first npm release. Until then, clone the repository and use `node dist/mapmyenterprise.mjs` wherever this page says `npx -y mapmyenterprise`:

```sh
git clone https://github.com/mapmyenterprise/mapmyenterprise
node mapmyenterprise/dist/mapmyenterprise.mjs --help
```

For option B: `node /path/to/mapmyenterprise/dist/mapmyenterprise.mjs setup --agent claude-code`, then `claude mcp add --transport stdio --scope user mapmyenterprise -- node /absolute/path/to/mapmyenterprise/dist/mapmyenterprise.mjs mcp`.
:::

```sh
npx -y mapmyenterprise setup --agent claude-code
```

Add `--global` to install them for all projects in `~/.claude/skills/`. Then add the MCP server:

```sh
claude mcp add --transport stdio --scope user mapmyenterprise -- npx -y mapmyenterprise mcp
```

Now `/mapmyenterprise` and the phase skills such as `/mme-capabilities` are available.

## Which folder is the model?

The MCP server works on one model folder. It uses, in this order:

1. the `--model <dir>` argument,
2. the `MME_MODEL_DIR` environment variable,
3. the nearest folder above the working directory that contains `mme.yaml`,
4. the working directory itself.

In Claude Code the working directory is your project, so start Claude Code in the map folder and it just works. To keep the map in a subfolder, pass it explicitly:

```sh
claude mcp add --transport stdio --scope project mapmyenterprise -- npx -y mapmyenterprise mcp --model ./map
```

## Usage

```text
/mapmyenterprise                 # continue where the map left off
/mapmyenterprise init            # start a new map
/mapmyenterprise status          # coverage, gaps and the suggested next phase
/mapmyenterprise capabilities    # jump to a phase
/mapmyenterprise export          # produce the viewer and the other exports
```

You can also just talk: "Import the application list in `sources/apps.xlsx` and map it to capabilities" works because the skill knows the method and the tools.
