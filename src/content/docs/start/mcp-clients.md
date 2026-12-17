---
title: MCP clients
description: Configuration snippets for the mapmyenterprise MCP server in every common MCP client, plus Docker.
---

The MCP server is called `mapmyenterprise` and speaks stdio. It works on exactly one model folder and offers [19 tools](/reference/mcp-tools/), three resources and one prompt per phase.

## The command

:::note[Before the first npm release]
The npm package `mapmyenterprise` is published with the first npm release. Until then, clone the repository and use `node dist/mapmyenterprise.mjs` wherever this page says `npx -y mapmyenterprise`:

```sh
git clone https://github.com/mapmyenterprise/mme
node mme/dist/mapmyenterprise.mjs --help
```

In an MCP configuration, start the server with `"command": "node"` and `"args": ["/absolute/path/to/mme/dist/mapmyenterprise.mjs", "mcp"]`. `setup` run from the clone prints this configuration with the path of your clone already filled in.
:::

```sh
npx -y mapmyenterprise mcp [--model <dir>]
```

Model folder resolution, in order: `--model`, the `MME_MODEL_DIR` environment variable, the nearest parent folder with an `mme.yaml`, the working directory.

## Claude Code

```sh
claude mcp add --transport stdio --scope user mapmyenterprise -- npx -y mapmyenterprise mcp
```

Use `--scope project` to write the entry into the project's `.mcp.json` and share it with your team. The [plugin](/start/claude-code/) adds the server automatically.

## Claude Desktop, Cursor, Gemini CLI, Windsurf and others

Most clients use the `mcpServers` format:

```json
{
  "mcpServers": {
    "mapmyenterprise": {
      "command": "npx",
      "args": ["-y", "mapmyenterprise", "mcp"],
      "env": { "MME_MODEL_DIR": "/absolute/path/to/acme-map" }
    }
  }
}
```

Set `MME_MODEL_DIR` whenever the client does not start servers in your project folder, as Claude Desktop does.

## VS Code (GitHub Copilot)

VS Code uses `.vscode/mcp.json` with a top-level `servers` key:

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

## Codex

```toml
[mcp_servers.mapmyenterprise]
command = "npx"
args = ["-y", "mapmyenterprise", "mcp"]
```

## Docker

The image runs the MCP server with the model mounted at `/model`. Keep `-i`, because MCP talks over standard input and output:

```sh
docker run -i --rm -v "$PWD:/model" ghcr.io/mapmyenterprise/mme
```

As an MCP client entry:

```json
{
  "mcpServers": {
    "mapmyenterprise": {
      "command": "docker",
      "args": ["run", "-i", "--rm", "-v", "/absolute/path/to/acme-map:/model", "ghcr.io/mapmyenterprise/mme"]
    }
  }
}
```

## Without an agent skill

The tools are self-describing, so a capable agent can work with them without the skill. The result is better with the skill, because the skill carries the method: the phases, the order of questions and the three rules. If your client supports MCP prompts, use the `phase-<id>` prompts, for example `phase-capabilities`.
