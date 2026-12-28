---
title: Workflow patterns and exit conditions
kicker: Chapter 20 · Agentic workflow design
lede: Start with the question, not the toy. Six patterns, their success and exit conditions, and five anti-patterns to avoid.
hero: workflow-patterns-and-exit-conditions
alt: "Slide titled Choose a workflow pattern: six patterns (triage, reporting, monitoring, review, classification, escalation) around the question 'The recipient needs to know...', with exit conditions, evidence measures and anti-patterns."
domain: [Design and implement agentic workflows and automations]
hue: 190
control: 70
objectives:
  - Align agentic workflows with common design patterns
sources:
  - title: "Microsoft Learn: Design business processes for agentic workflows"
    url: https://learn.microsoft.com/en-us/training/modules/design-business-processes-agentic-workflows/
  - title: "GitHub Agentic Workflows documentation"
    url: https://github.github.com/gh-aw/
---

## Choose from the question

A pattern is a reusable way to organise work. Complete the sentence: **"The recipient needs to know…"**

> Start with the question, not the toy.

| Pattern | Use when | You get |
| --- | --- | --- |
| **Triage** | New work needs initial handling | A request summary, missing information and a proposed next step |
| **Reporting** | An audience needs an overview of activity | A bounded summary with measures, findings and source links |
| **Monitoring** | A defined condition needs repeated checking | A relevant alert, or a clear no-action result |
| **Review** | An artifact needs comparing with criteria | Specific findings supported by evidence |
| **Classification** | Items need consistent grouping | Categories with reasons and uncertainty handling |
| **Escalation** | An exception needs another person's decision | A useful handoff to an authorised role |

## The differences that trip people up

- **Triage vs classification:** a correct category doesn't tell you the next action; a request can be classified correctly and still lack essential details.
- **Reporting:** define the period and measures. "Issues opened this week" and "issues still open" answer different questions.
- **Monitoring** looks for a **condition**, not just something new. Define what triggers an alert, what clears it, and when another is justified. Repeat suppression needs a stored record; don't assume the agent remembers previous runs.
- **Review** names the location, the criterion and the evidence. "This needs improvement" isn't a finding.
- **Classification** depends on definitions. Decide whether one, several or "uncertain" is allowed. On GitHub, labels can represent categories, but a proposed category doesn't automatically apply a label.
- **Escalation** isn't the default for every missing fact when a clarification would do.

## Success and exit conditions

An **exit condition** says when a run ends: a validated report delivered, an escalation recorded, or a monitor finding nothing. Define **unsuccessful exits** too, such as unavailable mandatory information. Never let a workflow run on until it produces an answer.

## Five anti-patterns

1. **One workflow for everything**: broad access and unclear completion.
2. **AI for fixed checks**: interpretation replacing a predictable rule.
3. **Forced certainty**: every item gets a category even when evidence is thin.
4. **Review without criteria**: opinion instead of a checkable finding.
5. **Automatic commitments**: a suggestion becomes an assignment or promise without authorisation.

## Combine patterns carefully

Triage may classify and escalate, but scheduled reporting usually deserves its own scope, audience and completion criteria. A weekly report doesn't replace monitoring if the team needs an earlier alert. Choose the **smallest combination** that answers the question.

**Boundary examples improve classification.** "Where is the access procedure?" (a question) and "The access procedure needs a new approval step" (a change request) use similar words but need different responses.

## Measures that expose weaknesses

Classification: wrongly assigned items, and ones that should have stayed uncertain. Review: unsupported findings and missed problems. Monitoring: unnecessary alerts and missed qualifying cases. A monitor can cut noise by sending almost nothing, and miss everything important. Agree the balance with the recipient before the pilot.
