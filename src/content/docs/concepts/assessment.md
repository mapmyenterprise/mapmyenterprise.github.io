---
title: Assessment scales
description: How capabilities are rated for maturity, strategic importance and operational criticality, and how the gap is computed.
---

Capabilities carry an assessment. It turns a capability map into a heatmap that shows where to invest.

```yaml
assessment:
  maturity: 3        # 0–5, 0 = not assessed
  importance: 5      # strategic importance 0–5, 0 = not assessed
  criticality: high  # none | low | medium | high
  note: Webshop orders are automated; phone orders are still manual.
```

## Maturity

How well the organisation performs the capability today.

| Value | Level | Typical evidence |
| --- | --- | --- |
| 0 | Not assessed | |
| 1 | Initial | Ad hoc, depends on individuals, no documented way of working |
| 2 | Repeatable | Done the same way most of the time, partly documented |
| 3 | Defined | Documented, trained and supported by systems |
| 4 | Managed | Measured with indicators and steered by them |
| 5 | Optimised | Improved continuously, a benchmark for others |

## Strategic importance

How much the capability matters for the organisation's goals.

| Value | Meaning |
| --- | --- |
| 0 | Not assessed |
| 1 | Commodity: needed, but anyone can do it, a candidate for outsourcing |
| 2 | Supporting |
| 3 | Important |
| 4 | Core: a large part of value creation depends on it |
| 5 | Differentiating: customers choose the organisation because of it |

## Operational criticality

What happens if the capability fails for a day: `none`, `low`, `medium` or `high`. Criticality matters most for NIS2, DORA and business continuity work and is independent of strategic importance. Payroll is rarely differentiating, but its failure is critical.

## The gap

When maturity and importance are both assessed, the **gap** is `importance − maturity`. A positive gap means the capability matters more than it is performed. Gap check `G13` flags capabilities with a gap of 2 or more and high criticality: they are where risk and opportunity meet.

## How to assess well

- Assess in a conversation with the owner and one other person who depends on the capability, not alone.
- Record the reason in `note`. A number without a reason cannot be challenged.
- Assess level-2 capabilities first. Level-1 assessments tend to average out the interesting parts.
- Leave `0` rather than guessing. Coverage shows what is missing.
