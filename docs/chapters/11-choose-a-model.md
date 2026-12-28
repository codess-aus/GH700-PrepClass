---
title: Choose a model as an operating decision
kicker: Chapter 11 · Cost and governance
lede: Compare models by the cost of a result that meets the same requirements, not by price alone. Fix the brief before you buy the bigger brain.
hero: choose-a-model-as-an-operating-decision
alt: "Slide titled Choose a model as an operating decision: three model groups, a table of the same job on four fictional models costing 1.5, 30, 30 and 150 credits, Auto tiers, Copilot Fusion levels, and steps before stepping up."
domain: [Enhance productivity by using GitHub Copilot, Use GitHub platform features]
hue: 255
control: 55
objectives:
  - Choose an appropriate model for business purpose or task
  - Identify how different models affect model output and explainability
  - Recognize considerations for choosing between models, including unique strengths of each mode
sources:
  - title: "GitHub Docs: GitHub Copilot billing and usage (models and pricing)"
    url: https://docs.github.com/en/copilot/concepts/billing-and-usage
  - title: "Microsoft Learn: Control Copilot costs, model choice and governance"
    url: https://learn.microsoft.com/en-us/training/modules/control-copilot-costs-model-choice-governance/
---

## The big idea

> The cheapest model is the one that gets it right with the fewest do-overs.

A cheaper model may need more corrections. A pricier one may add cost without improving the result. A model change never authorises broader access, changes to source figures, or spending beyond agreed limits.

**Before a model trial, answer four questions:** What does done look like? Which costs will you compare (credits, retries, human review effort)? Is it one task or several (mixed work drags old context into every request)? Who pays?

## Three groups in the model menu

| Group | Strength | Typical fit |
| --- | --- | --- |
| **Fast and cost-efficient** | Speed and low cost | Routine drafting, short summaries, reading a clear chart |
| **Versatile and highly intelligent** | Balance of speed and capability | Everyday business work, comparing drafts, updating summaries |
| **Most powerful at complex tasks** | Deeper reasoning | Multi-step analysis, hard trade-offs, complex multi-file changes |

The names don't tell you the price. Hover over a model in the picker to see input, cached input and output prices in AI credits and the maximum context.

## Same job, four models (fictional names, illustrative prices)

Job: 100,000 input tokens and 10,000 output tokens, no caching.

| Model | $ per M input / output | Cost | Credits |
| --- | --- | --- | --- |
| Example Fast Model A | 0.10 / 0.50 | $0.015 | 1.5 |
| Example Versatile Model B | 2 / 10 | $0.30 | 30 |
| Example Reasoning Model C | 2 / 10 | $0.30 | 30 |
| Example Reasoning Model D | 10 / 50 | $1.50 | 150 |

Lessons: the same job costs **100×** more on D than A; "most powerful" isn't always "most expensive" (B and C match); and long context can cost more, because some models charge a higher input rate above a threshold.

## Auto, Fusion, effort and context

- **Auto** tiers: **Efficiency** (lower cost for routine requests), **Balance** (speed and intelligence), **Intelligence** (capability first; may pick pricier models). No tier guarantees a price. On GitHub.com, hover over a response to see which model Auto used. Auto only switches at natural breakpoints to preserve cached context.
- **Copilot Fusion** may use more than one model per request. **Standard** (every plan) uses one model per task; **High** and **Max** (Pro+, Max, Business, Enterprise) add calls for substantial or deep work. No separate Fusion charge: you pay each model's rate.
- **Reasoning effort and context window**: start with defaults. Raise effort only after checking requirements, files, failure evidence and permissions. A bigger window is capacity, not tokens used. Set these before the session: changing them mid-session resets cached context.

## Models, output and explainability

Different models produce different output for the same prompt: wording, depth, structure and the likelihood of unsupported claims all vary. A more fluent model isn't better if it invents facts.

**Explainability** in practice means you can trace a result to its evidence. Ask any model to cite the source row, file or link for each claim, and treat a confident explanation without a source as unverified. Record which model produced which output (View message info) so you can compare and audit.

> Confidence is not evidence. Show me the source row.

## Match model to business work

| Task | Start with | Step up when |
| --- | --- | --- |
| Drafting from approved sources | Auto or Fusion | Quality falls short → versatile |
| Updating a summary to match approved figures | Auto (Balance) or Fusion (Standard) | Deeper reasoning is clearly needed → reasoning model |
| Comparing drafts or checking a report against figures | Auto or Fusion | Discrepancies are missed → versatile |
| Reading a usage-chart screenshot | A fast model that supports images | It misreads clear labels; always verify against the report data |

**Compare the whole task.** If Model A needs three attempts (4.5 credits) and B gets it first time (30 credits), A is cheaper, unless those attempts cost a reviewer an hour.

**Before stepping up:** state the requirement and how to test it; check the agent has the files, failure evidence and permissions; only then step up the model or effort.

> Fix the brief before you buy the bigger brain.
