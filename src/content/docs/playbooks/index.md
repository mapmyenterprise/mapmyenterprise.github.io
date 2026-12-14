---
title: Playbooks
description: Ready-made procedures for common occasions such as NIS2 scoping, AI readiness and ERP selection.
---

A playbook tells the agent what to emphasise for an occasion, which extra questions to ask and which outputs to produce. It turns a general survey into a deliverable a client recognises.

Playbooks are Markdown files with a short front matter in [`catalogs/playbooks/`](https://github.com/mapmyenterprise/mapmyenterprise/tree/main/catalogs/playbooks):

```markdown
---
id: nis2-scope
title: NIS2 scoping
occasion: nis2-dora
phases: [init, research, applications, information, organisation, review]
outputs: [scope statement, critical service list, dependency map]
---

# NIS2 scoping
…
```

The open playbooks cover the basics. They are listed under *Library* in the sidebar. Deeper playbooks with templates, client-ready deliverables and industry specifics are planned as part of the [partner programme](/project/open-core/).

## How the agent uses a playbook

1. During [init](/method/init/) the occasion is set, and the matching playbook is loaded.
2. In every phase the playbook adds questions and changes the emphasis.
3. In [review](/method/review/) it produces the outputs the playbook lists, from the same model.

## Write one

If you run a recurring kind of engagement, a playbook is a good way to share how you do it. Start a thread in [Discussions](https://github.com/mapmyenterprise/mapmyenterprise/discussions) with an outline, then open a pull request. See [Contribute](/community/contribute/).
