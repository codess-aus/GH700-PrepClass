---
title: Cost per accepted outcome
kicker: Chapter 29 · Supervise and prove value
lede: Prove value, not just speed. Count AI credits, compute and people's time, then divide by what a human actually accepted.
hero: connecting-ai-and-compute-costs-to-value
alt: "Slide titled Connect cost to value: cost per accepted outcome, where to find cost records, an illustrative five-day trial ($150 before versus $97 during, $15.00 versus $10.78 per accepted summary), and value beyond cost."
domain: [Human-in-the-loop tasks, Use GitHub platform features]
hue: 48
control: 85
objectives:
  - Ensure that agentic workflows meet requirements
  - Evaluate budget guardrails
sources:
  - title: "Microsoft Learn: Prove agentic workflow value"
    url: https://learn.microsoft.com/en-us/training/modules/prove-agentic-workflow-value/
  - title: "GitHub Docs: GitHub Copilot billing and usage"
    url: https://docs.github.com/en/copilot/concepts/billing-and-usage
---

## One number

**Cost per accepted deliverable** = total batch cost (AI credits + compute + people's time, including failed requests, incomplete requests and retries) ÷ number of accepted outcomes. If nobody accepts anything, you can't calculate it.

> Prove value, not just speed.

## Where the cost records are

| Cost | Where |
| --- | --- |
| Credits for one agent session | Session title → **Session spend**; **View message info** per response |
| Credits for an automation | **Agents → Automations** usage for the trial (to reconcile, not to add on top) |
| Credits by model for the month | Profile → **Settings → Billing and licensing → AI usage** (or ask the billing manager for an export) |
| Compute | Billing manager for billed runner or sandbox usage; a run's **Usage** page; **Metered usage → Sandbox** |
| People's time | Your team's review and correction minutes |

Credits inside your included allowance don't add a charge, but count them at list price anyway: the trial used those resources, and list price matters once allowances run out. Count each cost once. Agree one hourly rate with the measurement owner and record it.

## Worked example (fictional, $30 per hour)

| | Before | During the trial |
| --- | --- | --- |
| Human minutes | 300 → $150 | 180 (including fixes) → $90 |
| AI credits | – | 500 credits → $5 |
| Compute (including retries) | – | $2 |
| **Total cost** | **$150** | **$97** |
| Accepted summaries | 10 of 10 | 9 of 10 |
| **Cost per accepted summary** | **$15.00** | **$97 ÷ 9 = $10.78** |
| Median time to acceptance | 60 min | 40 min |

Human effort, cost and time to acceptance all fell, but throughput fell from 10 to 9. Investigate the unaccepted request, review quality evidence and confirm limits before expanding. The $97 is under the approved $120 budget, but staying within budget doesn't prove quality or authorise broader work.

> Cheaper and faster is a good start, not a conclusion.

## Value beyond cost

- **Time saved** creates capacity; it's only a cash saving if actual spending falls.
- **Cost avoided** needs a real alternative you would otherwise have paid for.
- **Risk reduction** needs evidence about defects, severity or incidents.
- **Adoption** counts show use, not value.

A value claim holds when people use the workflow for the work it supports, the work meets acceptance criteria reliably, and the result improves a measure the business already tracks.
