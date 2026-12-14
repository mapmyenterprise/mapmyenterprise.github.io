---
title: FAQ
description: Common questions about /mapmyenterprise, from ArchiMate and AI clients to data protection and pricing.
---

## Is this ArchiMate?

No. /mapmyenterprise is a survey method with a deliberately small metamodel, [mme-core](/concepts/metamodel/). It exports to the Open Group Exchange Format, so you can continue in Archi or another ArchiMate® tool when you need the full language. ArchiMate® is a registered trademark of The Open Group; /mapmyenterprise is not affiliated with The Open Group.

## Is this EDGY?

It is EDGY-compatible: identity, architecture and experience are all covered, and the mapping is documented. It is not made or endorsed by Intersection Group.

## Which AI clients does it work with?

Any agent that supports the open [Agent Skills](https://agentskills.io) standard for the method, and any MCP client for the tools. We test with Claude Code and document Codex, GitHub Copilot, Cursor, Gemini CLI and Claude Desktop. See [Other agents](/start/other-agents/).

## Which AI model should I use?

A capable model with tool use. The method relies on careful reading, asking good questions and keeping track of sources, which works best with current frontier models. The toolkit itself calls no model and has no AI vendor built in.

## Where does my data go?

Nowhere we can see. The model is a folder of YAML files on your machine or in your Git server. The MCP server and the CLI run locally, make no network requests and collect no telemetry. Your AI client sends what it reads to its model provider under your agreement with that provider, so choose a client and provider that fit your data protection requirements.

## Does it replace LeanIX, Ardoq or Bizzdesign?

Not necessarily. Those are repositories for running EA continuously at scale. /mapmyenterprise gets you to a reliable first map quickly and keeps it in an open format. Many organisations will map with /mapmyenterprise and then import into the tool they already have. Integrations are planned.

## How is it different from other ArchiMate MCP servers?

Those servers let an agent edit models in a notation. /mapmyenterprise adds what they lack: a method that leads a business-first survey, catalogs to start from, provenance on every statement, and coverage that says when the map is good enough.

## Can I use it for clients as a consultant?

Yes. The code is Apache 2.0, the catalogs CC BY-SA 4.0. You can use them in paid engagements. If you want to advertise with the /mapmyenterprise name, use white label or premium catalogs, look at the [partner programme](/project/open-core/) planned for 2027 and the [brand guidelines](/project/brand/).

## What does it cost?

The toolkit is free and open source. Paid offers for monitoring, hosting, partners and training are planned for 2027. See [Open core](/project/open-core/).

## Can I map in German?

Yes. Set `language: de` in `mme.yaml` and talk to the agent in German; names and descriptions are written in the language of the map. The catalogs and documentation are in English for now. German catalog translations are a welcome contribution.

## How do I get help?

Ask in [GitHub Discussions](https://github.com/mapmyenterprise/mapmyenterprise/discussions). For bugs, open an [issue](https://github.com/mapmyenterprise/mapmyenterprise/issues).
