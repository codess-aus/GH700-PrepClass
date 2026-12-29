---
title: Workshop learning path
kicker: Your GH-700 study pathway
lede: Follow the chapters, practise with GitHub and check your understanding at your own pace.
control: 75
---

## About this learning path

This path is for product managers, program and technical project managers, business analysts and other business professionals preparing for GH-700. You don't need deep coding experience.

**By the end, you'll be able to:**

1. Choose the right Copilot surface, mode, agent and model for a business task.
2. Turn agent output into durable GitHub artifacts: issues, pull requests, Projects items and wiki pages.
3. Estimate, monitor and cap Copilot and agentic workflow costs.
4. Apply least privilege, secrets hygiene and Responsible AI principles.
5. Design an agentic workflow or Copilot Automation from a real business process, with decision rights and exit conditions.
6. Supervise runs: steer, approve, stop, resolve failures and prove value with evidence.

## Prerequisites, accounts and permissions

| Need | Why | Notes |
| --- | --- | --- |
| A GitHub account | All exercises | Free accounts can do Projects, issues, pull requests and wikis |
| **A paid Copilot plan** (Pro, Pro+, Max, Business or Enterprise) | Agent sessions, custom agents, Automations | **Costs:** agent sessions, automations and agentic workflows use AI credits and Actions minutes. Set a budget first. |
| A **private** practice repository with write access | Automations need private or internal repositories | Use fictional data only |
| GitHub CLI, authenticated (`gh auth status`) | Agentic workflows exercise | Install the `gh aw` extension per the [gh-aw CLI docs](https://github.github.com/gh-aw/setup/cli/) |
| Organisation admin (optional) | Organisation billing, policies, MCP | Ask an admin for help if your organisation manages these settings |

Before practising, create a private repository or use a practice repository provided to you. Add `reports/q3-summary.md` and `data/q3-figures.csv` with fictional figures, plus a `docs/categories.md` file with example categories. Set an AI credits budget with **Stop usage when budget limit is reached**, or ask your organisation's billing manager about its budget.

## Follow the learning path

Work through each section in order, or use the [course map](map.md) to revisit an exam objective. Knowledge checks help you identify topics to review.

1. **Get oriented:** review the [exam blueprint](chapters/01-welcome.md) and explore the [home story](index.md).
2. **Orchestrate work with Copilot:** study [chapters 2–6](chapters/02-working-surface.md), practise choosing a surface and writing prompts, then complete [knowledge check 1](chapters/07-knowledge-check-1.md).
3. **Manage cost and governance:** study [chapters 8–13](chapters/08-tokens-and-credits.md), complete [knowledge check 2](chapters/14-knowledge-check-2.md), and review the [operating checklist](chapters/15-operating-checklist.md).
4. **Design workflows:** study [chapters 16–23](chapters/16-business-intent.md), map a process and complete [knowledge check 3](chapters/24-knowledge-check-3.md). Explore [chapters 32–37](chapters/32-agentic-workflows-intro.md) for Automations and GitHub Agentic Workflows.
5. **Supervise and prove value:** study [chapters 25–30](chapters/25-prove-value.md), inspect evidence and calculate cost per accepted outcome, then complete [knowledge check 4](chapters/31-knowledge-check-4.md).
6. **Prepare for the exam:** use the [exam-day recap](chapters/38-exam-day.md) and [learning resources](resources.md) to revisit your weaker areas.

## Hands-on exercises

The following chapters contain practice activities. Check the chapter for its steps and any expected results or clean-up:

1. **Sessions** (10 min, [Ch 2](chapters/02-working-surface.md)): start, rename, find and resume a session.
2. **Plan, then rewind** (15 min, [Ch 3](chapters/03-control-and-autonomy.md)): plan mode, then a checkpoint or `/rewind`.
3. **A read-only custom agent** (20 min, [Ch 4](chapters/04-agents-and-models.md)): `.github/agents/figures-checker.agent.md`, assigned from a Project item.
4. **The five-element prompt** (10 min, [Ch 5](chapters/05-context-and-chat.md)): structured versus vague output.
5. **Close the loop** (25 min, [Ch 6](chapters/06-close-the-loop.md)): Project from a template, issue, draft pull request with `Fixes #`, wiki decision page.
6. **Usage detective** (15 min, [Ch 10](chapters/10-read-and-manage-usage.md)): find the biggest mover in fictional data.
7. **Map a process** (20 min, [Ch 18](chapters/18-map-the-process.md)): seven stages plus four exception routes.
8. **A Copilot Automation** (20 min, [Ch 33](chapters/33-traditional-vs-agentic.md)): issue-intake triage with two tools and a 30-credit per-run cap.
9. **An agentic workflow** (30 min, [Ch 34](chapters/34-anatomy-of-a-workflow.md)): daily status report, compiled and run.
10. **Evidence and cost** (20 min, [Ch 27](chapters/27-inspect-run-evidence.md) and [Ch 29](chapters/29-cost-per-outcome.md)): fill an evidence row and compute cost per accepted outcome.

## Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| No **Automations** pane | Public repository, cloud agent disabled, or plan lacks Automations | Use a private repository; ask an admin to enable the cloud agent and automations policies |
| Agentic workflow fails on Copilot requests | Actions token lacks Copilot access | Enable "Allow use of Copilot CLI billed to the organization" or configure `COPILOT_GITHUB_TOKEN` ([Ch 37](chapters/37-organization-billing.md)) |
| `gh aw run` says the workflow isn't found | Not registered on the default branch | Commit both `.md` and `.lock.yml` to the default branch first |
| Session stops early | Budget or per-run credit limit reached | Check usage; raise the limit only with the billing owner |
| Custom agent doesn't appear | File not on the default branch, or wrong folder or extension | Use `.github/agents/<name>.agent.md` and merge it |
| Web search tool ignored | `web` isn't currently applicable to Copilot in the cloud | Run the research agent in VS Code or Copilot CLI |

## Clean-up

When you've finished, disable or delete practice automations and agentic workflows; stop and archive agent sessions; close practice issues and pull requests; delete practice repositories if no longer needed; remove any test secrets; and review your AI usage against your budget.
