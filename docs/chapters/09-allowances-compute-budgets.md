---
title: Allowances, compute and budget guardrails
kicker: Chapter 9 · Cost and governance
lede: Included usage, paid usage, compute from runners and cloud sandboxes, and the budgets that stop surprises.
hero: understanding-the-copilot-cost-model
alt: "Slide titled Understand the Copilot cost model showing tokens becoming AI credits, compute from runners and cloud sandboxes, cost levers, and managing the allowance with budgets and pooled licences."
domain: [Use GitHub platform features]
hue: 20
energy: 1.4
control: 50
objectives:
  - Evaluate budget guardrails
  - Evaluate token usage
sources:
  - title: "GitHub Docs: GitHub Copilot billing and usage"
    url: https://docs.github.com/en/copilot/concepts/billing-and-usage
  - title: "GitHub Docs: Billing for cloud and local sandboxes"
    url: https://docs.github.com/en/billing/concepts/product-billing/cloud-and-local-sandboxes
  - title: "GitHub Docs: Creating automations (AI credit limits)"
    url: https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/create-automations
---

## Compute: the second half of the bill

| Term | Meaning |
| --- | --- |
| **Runner** | A machine that runs GitHub Actions jobs. GitHub-hosted runners are billed by the minute; larger runners cost more per minute. |
| **Cloud sandbox** | An isolated Linux environment GitHub creates for a Copilot session. Copilot clones your repositories there and runs commands, tests and changes there, not on your machine. |
| **Cloud session** | A session running in that sandbox, for example `copilot --cloud` in Copilot CLI. You can continue it from another client and don't need to stay connected. |

The included **Actions allowance** is a shared USD amount for standard hosted runners and cloud sandboxes (on GitHub Team and Enterprise Cloud, larger runners too). Cloud and Actions compute draw on the same monthly allowance, **separate from AI credits**. Failed runs and reruns count.

**Copilot code review** uses AI credits and Actions compute. GitHub picks the model and doesn't disclose it, so cost per review varies. Automatic review triggers start extra paid reviews.

Check personal compute: profile picture → **Settings → Billing and licensing → Overview → Metered usage**, then **Actions** or **Sandbox**.

## Allowances

- **Included usage**: the credit allowance that comes with your plan. **Additional usage**: anything beyond, only charged while paid usage is enabled.
- **Individual plans** (Pro, Pro+, Max): a monthly allowance; paid usage beyond it needs a budget you set.
- **Business and Enterprise**: each licence adds a fixed number of credits to **one shared pool**. Example from the course: 100 Business licences × 1,900 credits = 190,000 shared credits. Admins can disable paid usage to prevent extra charges.
- Unused credits **don't roll over**. Allowances reset on the 1st of each month at midnight UTC.
- Run out? Individuals can upgrade, set a budget or wait. Business or Enterprise members see a banner to request more budget from their admin.

## Budget guardrails: choose by need

Checking usage shows what's been used. An **alert** tells people when a level is reached. An **enforced limit** stops paid usage at the limit. Some budgets only alert unless configured to stop.

| Need | Control |
| --- | --- |
| Cap one person's billed usage | **User-level budget** (always stops at the limit) |
| Cap paid usage beyond included credits | **Organisation or cost centre budget**, or an **enterprise spending limit** |
| Prevent any charge beyond included credits | Disable the **AI credits paid usage policy** (on by default) |
| Keep people off expensive models | **Model policies** (they don't cover code review and don't cap spending) |
| Cap autonomous runs | **Automation AI credit limits** (below) and `max-ai-credits` in agentic workflows |

A new budget only counts usage **after** you create it.

**Create a budget:** **Settings → Billing and licensing → Budgets and alerts → New budget → AI credits budget**, choose scope, enter the amount in dollars, tick **Stop usage when budget limit is reached**, enable alerts (75%, 90% and 100%), and create. If your organisation pays, ask the owner or billing manager; a personal budget won't control that spending.

## Autonomous runs need a stopping condition

A time limit doesn't cap credits. In a repository open **Agents → Automations** and set AI credit limits **per run, daily, weekly or monthly** (blank means no limit).

- **Per run** stops an active run at its limit (30-credit minimum).
- **Daily, weekly, monthly** block **new** runs but don't stop an active one.
- Limits reset at midnight UTC.

For GitHub Agentic Workflows, `max-ai-credits` caps a single run ([chapter 36](36-aw-usage-and-billing.md)).

## Exam traps

- A budget isn't retroactive.
- Model policies don't cap spending.
- Daily limits on automations don't stop a run that's already going; per-run limits do.
