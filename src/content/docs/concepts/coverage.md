---
title: Facets and coverage
description: The eight facets of a map and how coverage per facet is measured from presence, confirmation and connection.
---

A map is never complete, but it can be complete enough. /mapmyenterprise measures that per **facet**.

## The eight facets

| Facet | Element types | Main question |
| --- | --- | --- |
| identity | goal | Why does the organisation exist and where does it want to go? |
| experience | customer segment, product, channel | Who does it serve, with what, through which channels? |
| capabilities | capability | What must it be able to do? |
| organisation | org unit, role, partner | Who does it, and who is accountable? |
| applications | application, technology | Which systems support it? |
| information | information object | Which data matters, and which system masters it? |
| value-streams | value stream, process | How does value flow end to end? |
| change | initiative | What is already changing? |

## Coverage

Coverage is a score from 0 to 100 per facet, the mean of three parts:

1. **Presence.** Does the facet have at least the minimum number of elements for the occasion's depth? `light` needs 1, `standard` 3, `deep` 5. Fewer counts proportionally.
2. **Confirmation.** The share of the facet's elements with status `confirmed` or `approved`.
3. **Connection.** The share of the facet's elements that pass all connection [gap checks](/reference/validation/) that apply to them. A check counts once the model holds an element type that could close it, so an early phase is not marked down for work planned later. Each facet lists the gap codes behind its connection part (`connection_gaps`); the capabilities facet also reports `assessed` (the share with an importance score), `assessed_count` and `maturity_missing`, which are not part of the score.

Facets the occasion marks as `none` are left out. The overall score is the mean of the included facets.

Next to it, `draft` is the mean of presence and connection only: how complete the map is as a draft before anyone has confirmed it. An unattended run ends with a high draft and a low overall score; the confirmation round closes the difference.

Coverage can drop when an honest element is added whose links are not known yet, for example an information object without a known master system. That is correct: the gap is now visible and becomes a question. Never leave out a real element or add a guessed link to keep the score up.

## Reading it

- High presence, low confirmation: the agent has drafted a lot that nobody has checked yet. Schedule interviews.
- High confirmation, low connection: the parts are known but not linked. Ask who owns what and which systems support which capabilities.
- A facet stuck at zero: either it was skipped on purpose, or the right person has not been asked.

Ask the agent with `/mapmyenterprise status`, call `mme_status` or `mme_gaps` directly, or run `mapmyenterprise status` on the command line. The Map Viewer shows coverage in its header.
