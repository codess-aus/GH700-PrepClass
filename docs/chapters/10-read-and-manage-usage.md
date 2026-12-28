---
title: Read and manage usage
kicker: Chapter 10 · Cost and governance
lede: When the bill jumps, don't panic. Investigate. The table tells you where, not why.
hero: read-and-manage-usage
alt: "Slide titled Read and manage usage: reading the AI usage report, finding the increase by task type, four suspects (more tasks, pricier model, more context, retries), spending controls, and habits that reduce usage."
domain: [Use GitHub platform features]
hue: 30
energy: 1.3
control: 55
objectives:
  - Evaluate token usage
  - Evaluate budget guardrails
sources:
  - title: "GitHub Docs: GitHub Copilot billing and usage"
    url: https://docs.github.com/en/copilot/concepts/billing-and-usage
  - title: "GitHub Docs: Managing agent sessions (token usage)"
    url: https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/manage-and-track-agents
  - title: "Microsoft Learn: Control Copilot costs, model choice and governance"
    url: https://learn.microsoft.com/en-us/training/modules/control-copilot-costs-model-choice-governance/
---

## The rule

> When usage rises, compare the report with completed work **before** you change the budget or the model.

**Who does what:** the **task owner** decides what the task needs and accepts the result; the **session operator** starts and directs the agent; the **billing manager** changes spending controls; the **repository administrator** changes repository settings; **eligible reviewers** approve changes.

## Where to look

- **While you work:** Copilot settings on GitHub.com → **Usage**; on the Copilot home page **Settings → Current plan → View plan**; the gauge icon next to the prompt box opens the **Monthly limit** panel.
- **Full AI usage report:** individuals: billing overview → **Billing and licensing → AI usage**. Business or Enterprise members: Copilot settings → **Usage this cycle** (your own total). Organisation owners and billing managers: **Billing and licensing → AI usage** for account-wide reports.
- The **Usage report** is the broad billing picture across GitHub products. The **AI usage report** is Copilot-specific: included and additional credits, usage by **Models** and by **Days**. **Get usage report** emails a CSV for a time frame.

## Find the biggest mover

| Task type | Week 1 credits | Week 2 credits | Change |
| --- | --- | --- | --- |
| Issue summaries | 80 | 90 | +10 |
| Draft comparisons | 120 | 130 | +10 |
| Report updates | 100 | 580 | **+480** |
| **Total** | 300 | 800 | +500 |

Report updates explain 480 of the 500-credit increase. Investigate that first.

> The table tells you where, not why.

**Four suspects:** more tasks · a pricier model · more context per request · retries after failed attempts. Divide each week's credits by tasks finished. If cost per task is flat, the team simply did more. If it rose, look at model, context and retries.

## Dig into a session

Open the agent's pull request, find "Copilot started work on behalf of…" and select **View session** (or use **Sessions** in the sidebar or the repository's **Agents** tab). **View message info** shows model and credits per response. **Session spend** shows total credits; **Tokens** shows input and output.

**Cost signals:** a powerful model or high reasoning effort the task doesn't need; a large Code Review line; automations without a limit.

## Habits that cut usage

1. **Clear prompts**: goal, relevant context, examples, stopping condition. Specific feedback beats "try again".
2. **New chat** when switching to unrelated work, finishing a phase, or when answers slow down or forget details.
3. **Personal plan**: pick one frequent task and one to three habits for a week; check usage and quality afterwards.

> A precise prompt is the cheapest feature in Copilot.

## Try it (15 minutes, with fictional data)

Ask an approved Copilot client to: "Compare these two weeks of credits by task type. Show totals and the biggest increases. Separate facts from possible causes. Don't invent figures." Then check every calculation against the table yourself.
