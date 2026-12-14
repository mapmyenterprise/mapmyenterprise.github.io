---
title: Provenance and confidence
description: Every element and relation records where it came from, how sure we are and whether a person has confirmed it.
---

An AI agent can draft an enterprise model in hours. The hard part is trusting it. /mapmyenterprise makes every statement traceable.

## The provenance block

Every element file carries one:

```yaml
provenance:
  status: proposed          # proposed | confirmed | approved
  confidence: medium        # low | medium | high
  source: "Website, about page, read 2026-12-14"
  by: agent                 # agent | human
  updated: 2026-12-14
```

Relations may carry their own provenance with the same fields. If they do not, they inherit it from the element they are stored in.

## Status

| Status | Meaning | Who sets it |
| --- | --- | --- |
| `proposed` | Suggested by an agent or taken from a catalog. Not yet checked. | The agent, the catalog import, the CSV import |
| `confirmed` | A knowledgeable person confirmed it, in an interview or a review. | The agent, on a person's explicit answer, via `mme_confirm` |
| `approved` | The model owner released it for decisions and reports. | The model owner |

The rule behind it is the first rule of the method: **the agent proposes, a person confirms.** The skill never marks something as confirmed on its own judgement.

## Confidence

Confidence says how sure the source is, independent of status:

- `high`: stated explicitly in an authoritative source, or confirmed by the person responsible.
- `medium`: derived from a reliable source, or stated by someone who knows but does not own it.
- `low`: inferred, guessed from indirect evidence, or contradicted elsewhere.

A `proposed` element with `low` confidence is flagged by gap check `G12`: it is the first thing to ask about.

## Source

The source is free text and must let a reader find the evidence again: a URL and date, a document and page, an interview with a role and a date. Name roles, not people: "Interview with the head of logistics, 2026-12-10".

## Why it matters

- **Reviewable AI output.** A reviewer can sort by status and confidence and check the doubtful parts first.
- **Honest coverage.** [Coverage](/concepts/coverage/) counts confirmed elements, so a map full of proposals does not look finished.
- **Audits.** For NIS2, DORA or due diligence, every statement in the map can be traced to evidence.
- **Git history.** Combined with commits, you know who changed what, when and based on which source.
