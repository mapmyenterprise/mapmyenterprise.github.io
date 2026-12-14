---
title: Introducing /mapmyenterprise
date: 2026-12-14
authors: team
excerpt: An open, AI-first toolkit to map a whole enterprise in days rather than months. A guided agent skill, a minimal metamodel, an MCP server and open catalogs, as of today on GitHub.
tags: [release, method]
---

Today we publish /mapmyenterprise, an open toolkit that lets enterprise architects, consultants and tool builders map a whole organisation as a consistent model in days rather than months.

## Why

Enterprise architecture in mid-sized companies rarely fails at method. It fails at effort. Repository tools cost five to six figures a year, modelling needs specialists, and the model goes stale the week the project ends.

AI changes that economy. An agent can read the website, the annual report and the application list before the first interview. It can ask the questions the documents did not answer. It can keep the model current when the next document arrives. What has been missing is a method that tells the agent what a complete, business-first picture of an organisation is, and a model that keeps the agent honest.

## What

/mapmyenterprise has three open building blocks.

**The skill `/mapmyenterprise`.** A guided survey in nine phases, from init and research to identity, capabilities, organisation, applications, information, value streams and review. It follows the open Agent Skills standard, so it runs in Claude Code, Codex, Copilot, Cursor, Gemini CLI and other agents. The slash in the name is the point: you start it like a command and the agent runs the method.

**The metamodel `mme-core`.** Fourteen element types and nine relations, with the business capability as the anchor. Deliberately smaller than a full modelling language, because a map that gets finished beats a model that does not. When you need more, export to the Open Group Exchange Format and continue in Archi.

**The MCP server.** Eighteen tools to create, link, confirm, assess, check, query and export the model from any MCP client. The model itself is a folder of YAML files in Git: diff-able, reviewable, yours.

Around them: open capability catalogs for several industries, question catalogs for every phase, a Map Viewer in a single HTML file, an AI context pack that other agents in your organisation can read, and a complete example.

## Provenance is the feature

An agent that drafts a model in an hour is only useful if you can trust the result. In /mapmyenterprise every element records its source, a confidence and a status: proposed by the agent, confirmed by a person, approved by the model owner. Coverage per facet counts what people confirmed, not what the agent guessed. The rule for the agent is simple: it proposes, a person confirms.

## What is next

We are looking for design partners to map real organisations with the toolkit in the first quarter of 2027. The goal is to show that a company can be mapped in about five days. If that sounds like your next engagement, write to us in [GitHub Discussions](https://github.com/mapmyenterprise/mapmyenterprise/discussions).

Start with the [quickstart](/start/quickstart/), look at the [SouthGate example](/examples/southgate/), and tell us what is missing.
