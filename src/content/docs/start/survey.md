---
title: Survey page
description: Ask people who do not work with an AI agent. Open questions and capability ratings as a web page, answers back into the map.
---

Not everybody who knows the answers works with an AI agent. The survey page shows the open questions of a map and the capabilities that still need a rating as a simple web page. People click and type; the agent works their answers into the map afterwards.

## What the page shows

- **Open questions** from `open-questions.md`, grouped by phase, each with the role it is meant for and why it is asked. Where the agent found a likely answer in the sources, the page shows it as a **suggested answer**: one click on *Agree* answers the question. Questions can also offer **options** to pick from. *Don't know* and *Later* put a question on a list for somebody else or another day.
- **Capability ratings**: importance and maturity from 1 to 5 and criticality, with the [scales](/concepts/assessment/) on the page. The page lists capabilities that are not rated yet; `--all` lists every capability with its current rating.
- A field for the person's **role**. It becomes the source of the answers, so the map names a role, not a person.

## On your own computer

```sh
npx -y mapmyenterprise survey
```

The page opens at `http://127.0.0.1:4747/`. Only this computer can reach it. Every click is saved to `survey/answers.json` in the model folder, so you can stop and continue later. Answers given while the page is not running stay in the browser and are saved the next time.

In an agent, say "let me answer the open questions on a page": the agent calls `mme_survey` and gives you the address.

## As a file to send

```sh
npx -y mapmyenterprise survey page --to "Head of Sales" --include cap-sales --out sales.html
```

This writes one HTML file. It contains only the questions and capabilities you selected, loads nothing from the internet and sends nothing anywhere. The person opens it, answers, clicks *Download answers* and sends the file back. Send it only to people who may see the questions and capability names in it.

| Option | Use it to |
| --- | --- |
| `--phase <id>` | Ask only one phase, including the interview questions of that phase from the catalog |
| `--to <role>` | Ask only the questions addressed to one role |
| `--only questions` or `--only ratings` | Leave the other part out |
| `--include cap-a,cap-b` | Rate only these capabilities and everything below them, for example one area for its head |
| `--max-level <n>` | Rate down to this level (default 2) |

## Bring the answers in

```sh
npx -y mapmyenterprise survey import                     # survey/answers.json, shows the plan
npx -y mapmyenterprise survey import sales.json --apply  # a file somebody sent back, written
```

- **Ratings** are written to the capabilities, with role and date as `source` and `confidence: medium`.
- **Written answers** are recorded word for word under their question in `open-questions.md`, for example `*Answer 2026-12-17, Head of Sales:* Keep it inside Sales.` Turning a sentence into elements and relations is a judgement, so the agent does it: the next `/mapmyenterprise` sees the answers (`mme_status` lists them as `answers_to_work_in`), writes the elements with the person as source and marks the questions answered.
- Importing the same answers twice changes nothing.

New maps keep `survey/` out of Git. In an older map, add `survey/` to its `.gitignore` if the raw answers should not be committed.
