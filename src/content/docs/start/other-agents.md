---
title: Other agents
description: Use the /mapmyenterprise skills with Codex, GitHub Copilot, Cursor, Gemini CLI and the Claude apps.
---

The skills follow the open [Agent Skills](https://agentskills.io) standard: a folder with a `SKILL.md` file and references. Every agent that supports the standard can run them. The tools come from the MCP server, which every MCP client can start.

## Install the skills

The quickest way is the setup command. It copies the skills into the right folder and prints the MCP configuration for your agent:

:::note[Before the first npm release]
The npm package `mapmyenterprise` is published with the first npm release. Until then, clone the repository and use `node dist/mapmyenterprise.mjs` wherever this page says `npx -y mapmyenterprise`:

```sh
git clone https://github.com/mapmyenterprise/mme
node mme/dist/mapmyenterprise.mjs --help
```

In an MCP configuration, start the server with `"command": "node"` and `"args": ["/absolute/path/to/mme/dist/mapmyenterprise.mjs", "mcp"]`. `setup` run from the clone prints this configuration with the path of your clone already filled in.
:::

```sh
npx -y mapmyenterprise setup --agent codex      # or copilot, cursor, gemini, all
npx -y mapmyenterprise setup --agent all --global
npx -y mapmyenterprise setup --agent cursor --dry-run   # show what would happen
```

Without `--global`, skills go to `.agents/skills/` in the current project. With `--global`, they go to `~/.agents/skills/`. If your agent looks in a different folder, copy them there: each skill is one self-contained folder.

If you already use the cross-agent `skills` installer, that works too:

```sh
npx skills add mapmyenterprise/mme
```

## Add the MCP server

All agents start the same command: `npx -y mapmyenterprise mcp`. Only the configuration file differs.

### Codex

In `~/.codex/config.toml`:

```toml
[mcp_servers.mapmyenterprise]
command = "npx"
args = ["-y", "mapmyenterprise", "mcp"]
```

### GitHub Copilot in VS Code

In `.vscode/mcp.json`. Note the top-level key `servers`:

```json
{
  "servers": {
    "mapmyenterprise": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "mapmyenterprise", "mcp"]
    }
  }
}
```

### Cursor

In `.cursor/mcp.json` for the project, or `~/.cursor/mcp.json` for all projects:

```json
{
  "mcpServers": {
    "mapmyenterprise": {
      "command": "npx",
      "args": ["-y", "mapmyenterprise", "mcp"]
    }
  }
}
```

### Gemini CLI

In `~/.gemini/settings.json` or `.gemini/settings.json`:

```json
{
  "mcpServers": {
    "mapmyenterprise": {
      "command": "npx",
      "args": ["-y", "mapmyenterprise", "mcp"]
    }
  }
}
```

### Claude Desktop and the Claude apps

Add the server to `claude_desktop_config.json` (Settings, Developer, Edit config). Desktop apps do not start servers in your project folder, so name the model folder explicitly:

```json
{
  "mcpServers": {
    "mapmyenterprise": {
      "command": "npx",
      "args": ["-y", "mapmyenterprise", "mcp", "--model", "/Users/you/maps/acme-map"]
    }
  }
}
```

To use the method there as well, zip the `skills/mapmyenterprise` folder and upload it as a skill in the app's settings.

## Check that it works

Ask your agent: "Call `mme_status` and tell me what you see." On an empty folder it reports that there is no `mme.yaml` yet and suggests `mme_init`.

The configuration for every client is collected on one page: [MCP clients](/start/mcp-clients/).
