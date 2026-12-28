---
title: Define value before automation
kicker: Chapter 26 · Supervise and prove value
lede: Compared to what? Set a baseline, targets and consistent measures before the first request. No baseline, no bragging rights.
hero: define-value-before-automation
alt: "Slide titled Define value before automation: five setup steps, consistent measures (cycle time, human effort, throughput, error, rework and exception rates, cost), and a baseline versus target table for ten summary requests over five days."
domain: [Human-in-the-loop tasks]
hue: 45
control: 80
objectives:
  - Ensure that agentic workflows meet requirements
sources:
  - title: "Microsoft Learn: Prove agentic workflow value"
    url: https://learn.microsoft.com/en-us/training/modules/prove-agentic-workflow-value/
---

## Five setup steps

1. **Measure today's work**: that's your baseline.
2. **Set a target outcome.**
3. **Define acceptance criteria**, for example: every figure matches the approved figures file, and no claim goes beyond the figures.
4. **Put the criteria in one checklist** as a task list in the workflow's GitHub issue, and name the reviewer.
5. **Record the plan and boundary** in a shared spreadsheet: amount of work (ten requests), period, who accepts, evidence sources, and which work, time and costs you'll count. Set it in advance so nobody moves the goalposts.

> No baseline, no bragging rights.

**Requests versus attempts:** a request is a piece of work; an attempt is a try at it. One summary needing one retry = 1 request, 2 attempts. Counting attempts as requests inflates numbers and hides retries.

## Consistent measures

| Measure | Definition |
| --- | --- |
| **Cycle time** | From ready for work until a person accepts it, including waiting |
| **Human effort** | Total minutes on setup, monitoring, review and corrections |
| **Throughput** | Accepted outcomes in a stated period |
| **Error rate** | Requests whose first output had at least one verified defect ÷ all requests attempted |
| **Rework rate** | Requests needing correction ÷ all attempted |
| **Exception rate** | Requests with at least one exception (a situation outside the plan needing a person's decision) ÷ all attempted |
| **Cost** | People's time plus resources inside your documented boundary |

Setup time can span requests: 30 setup minutes across ten requests = 3 minutes each. Keep every definition identical before and during the trial; if one changes, record the date and don't compare across it.

## Baseline and targets (course example)

| Measure | Baseline | Target |
| --- | --- | --- |
| Accepted summaries | 10 of 10 | At least 9 of 10 |
| Median cycle time (accepted) | 60 minutes | 45 or less |
| Total human effort | 300 minutes (30 of rework) | 200 or less |
| Unsupported claims or disallowed data | None | None in any accepted output |
| Cost inside the boundary | $150 of people's time | $120 or less (approved budget) |

Report any unsupported claim or disallowed data **as its own finding**, so an average never hides it.

## Two questions for the work owners

**Which costs will I count, and who supplies the numbers?** (People's time including review and corrections, plus AI credits and compute; the billing manager supplies costs and included amounts.) **Where will the evidence come from?** (The summary version, figures file version, agent session, run records and the reviewer's figure-check record.)
