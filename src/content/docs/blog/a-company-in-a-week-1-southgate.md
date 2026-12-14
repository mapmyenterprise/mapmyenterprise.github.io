---
title: "A company in a week #1: SouthGate"
date: 2026-12-14
authors: team
excerpt: The first part of our series on surveys with /mapmyenterprise. We map SouthGate, a fictional food wholesaler in Vienna, in five days and find out why its first AI project is not an AI project.
tags: [a company in a week, example]
---

*A company in a week* is a series about surveys with /mapmyenterprise: what we asked, what the documents already told us, what the map revealed. We start with a fictional company, so we can publish every file. Later parts will cover real, anonymised maps.

## The company

SouthGate Inc. is a B2B food wholesaler in Vienna with about 240 employees and 1,900 business customers: retailers, restaurants and resellers. More than 500 products from 12 countries, a web shop and an app with real-time stock, its own fleet with a cold chain, and a promise of 98 % on-time delivery. SouthGate is fictional, its challenges are not.

## The occasion

The CEO's question at the kick-off: "Everybody talks about AI. I want to know where it pays off for us first." The agent set the occasion to `ai-adoption`, which means deep on capabilities, information and applications, light on value streams. And it asked which decisions the map should support by Friday: which two or three AI use cases start in 2027, and what has to be fixed before.

## Monday: init and research

The agent read the website, a company profile, the org chart and an export from the single sign-on system, and created 71 proposals, each with a source and a confidence. It asked nothing it could answer from the documents. The org chart alone produced eleven units, ten roles, and one remark worth keeping: there is no data, analytics or AI role.

## Tuesday: identity and capabilities

One hour with the CEO and the head of sales. The agent's proposed goal "become the leading digital food wholesaler in Austria" turned out to be marketing; what SouthGate actually measures is on-time delivery and the digital order share. The head of sales added personalisation: customers want suggestions that fit their menu.

Then a three-hour workshop with all heads of department. The agent started from two catalogs, cross-industry and wholesale distribution, and tailored them on screen: it kept 63 of 181 entries, moved six, renamed five into SouthGate's words, and added one no catalog had, personalised recommendations. Then the group assessed maturity and importance.

## Wednesday: organisation and applications

Ownership per capability went quickly, with one exception: nobody felt responsible for data and analytics. The application import showed why a dry run matters: 26 rows, but several were the same system under another name. The agent merged them and kept the other names as aliases, so the next import updates instead of duplicating.

## Thursday: information and value streams

The most important answer of the week came from a simple question: which system is the master for the sales history? The ERP has invoices, the web shop has orders, phone orders go into the ERP, and category managers copy everything into Excel. There is no single sales history, and both demand forecasting and personalised recommendations depend on it.

## Friday: review

Gap check, coverage, and a walk through the open points with the board: data and analytics without an owner, the sales history without a master system, eight critical capabilities two or more levels below their importance, three of them in data.

## What the map showed

**Logistics is strong.** Route planning, last-mile delivery, the cold chain and the warehouse are at maturity 4. AI would only optimise at the margin.

**Planning and data are weak.** Demand and supply planning scores 2 of 5 against an importance of 5. Shelf-life management, master data and data governance are as weak. Food waste and personalisation both depend on them.

**So the first AI project is not an AI project.** The board decided to start a data foundation programme in January, owned by the head of IT and digital, and the AI demand forecasting pilot in February. Personalised recommendations stay an idea until the sales history is consolidated. The ERP migration already under way is the chance to put data ownership and master data rules into place.

And a quick win nobody had planned: manual order capture causes about one in five complaints. Reading e-mail orders with AI is on the list for the next review.

## Look at it yourself

The whole model, the Map Viewer and the day-by-day walkthrough are public: [SouthGate example](/examples/southgate/). Clone the repository, connect your agent and ask it your own questions.

Next in the series: a real, anonymised map from a pilot. Want yours to be the one? Write to us in [GitHub Discussions](https://github.com/mapmyenterprise/mapmyenterprise/discussions).
