---
title: Workshop guide
kicker: For presenters and study groups
lede: Run GH-700 prep as a one-day workshop or three 2-hour sessions, with audience, objectives, prerequisites, costs, a run of show, exercises, troubleshooting and clean-up.
control: 75
---

## Audience and outcomes

**Audience:** product managers, program and technical project managers, business analysts and other business professionals preparing for GH-700. No deep coding experience is needed.

**By the end, learners can:**

1. Choose the right Copilot surface, mode, agent and model for a business task.
2. Turn agent output into durable GitHub artifacts: issues, pull requests, Projects items and wiki pages.
3. Estimate, monitor and cap Copilot and agentic workflow costs.
4. Apply least privilege, secrets hygiene and Responsible AI principles.
5. Design an agentic workflow or Copilot Automation from a real business process, with decision rights and exit conditions.
6. Supervise runs: steer, approve, stop, resolve failures and prove value with evidence.

## Prerequisites, accounts and permissions

| Need | Why | Notes |
| --- | --- | --- |
| A GitHub account per learner | All exercises | Free accounts can do Projects, issues, pull requests and wikis |
| **A paid Copilot plan** (Pro, Pro+, Max, Business or Enterprise) | Agent sessions, custom agents, Automations | **Costs:** agent sessions, automations and agentic workflows use AI credits and Actions minutes. Set a budget first. |
| A **private** practice repository per learner, with write access | Automations need private or internal repositories | Use fictional data only |
| GitHub CLI, authenticated (`gh auth status`) | Agentic workflows exercise | Install the `gh aw` extension per the [gh-aw CLI docs](https://github.github.com/gh-aw/setup/cli/) |
| Organisation admin (optional) | Organisation billing, policies, MCP | Demonstrate rather than have every learner configure |

**Before the day:** create a template practice repository containing `reports/q3-summary.md` and `data/q3-figures.csv` with fictional figures, and a `docs/categories.md` file. Ask learners to create their copy from the template. Set an AI credits budget with **Stop usage when budget limit is reached** for each learner or the organisation.

## Run of show (one day, about 6 hours)

| Time | Segment | Site material | Exercise |
| --- | --- | --- | --- |
| 0:00–0:15 | Cold open and exam blueprint | [Home story in pitch mode](index.md), [Ch 1](chapters/01-welcome.md) | – |
| 0:15–1:15 | Orchestrating Copilot | Ch [2](chapters/02-working-surface.md)–[6](chapters/06-close-the-loop.md) | Sessions (Ch 2), checkpoints (Ch 3), prompts (Ch 5), Projects to wiki (Ch 6) |
| 1:15–1:30 | Knowledge check 1 | [Ch 7](chapters/07-knowledge-check-1.md) | – |
| 1:30–1:45 | Break | | |
| 1:45–2:45 | Cost, models and governance | Ch [8](chapters/08-tokens-and-credits.md)–[15](chapters/15-operating-checklist.md) | Price cards (Ch 8), usage analysis (Ch 10), custom agent (Ch 4) |
| 2:45–3:00 | Knowledge check 2 | [Ch 14](chapters/14-knowledge-check-2.md) | – |
| 3:00–3:45 | Lunch | | |
| 3:45–4:45 | Designing workflows | Ch [16](chapters/16-business-intent.md)–[23](chapters/23-version-and-recover.md), [32](chapters/32-agentic-workflows-intro.md)–[37](chapters/37-organization-billing.md) | Process map (Ch 18), Automation (Ch 33), agentic workflow (Ch 34) |
| 4:45–5:00 | Knowledge check 3 | [Ch 24](chapters/24-knowledge-check-3.md) | – |
| 5:00–5:45 | Supervising and proving value | Ch [25](chapters/25-prove-value.md)–[30](chapters/30-improve-systematically.md) | Inspect a run and cost-per-outcome sheet (Ch 27 and 29) |
| 5:45–6:00 | Knowledge check 4 and exam day | [Ch 31](chapters/31-knowledge-check-4.md), [Ch 38](chapters/38-exam-day.md) | – |

For three 2-hour sessions, split at the two knowledge-check breaks.

## Hands-on exercises

Each chapter's **Try it** section has full steps, expected results and clean-up. The core set:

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

Disable or delete automations and agentic workflows; stop and archive agent sessions; close practice issues and pull requests; delete practice repositories if no longer needed; remove any test secrets; review the month's AI usage report against the budget.

## Presenter notes

- Present the [home story in pitch mode](index.md) (▶ Pitch mode): 14 slides, about 9 minutes, keyboard arrows to navigate, optional narration with voice choice. Stage directions in parentheses aren't spoken.
- The full word-for-word [presenter transcript](speakernotes.md) covers all 37 original slides.
- Every number in the examples is **illustrative**. Say so out loud.
