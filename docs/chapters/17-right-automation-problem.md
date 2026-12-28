---
title: Choose the right automation problem
kicker: Chapter 17 · Agentic workflow design
lede: Don't hire a detective to check a checkbox. Pick a defined, valuable, inspectable process, and measure it before you start.
hero: choose-the-right-automation-path
alt: "Slide titled Identify the right automation problem: fixed rules versus agentic analysis versus human decisions, test suitability, measuring real value (60 minutes down to 15 plus 10 saves 35), and proceed, improve the process first, or keep human-led."
domain: [Design and implement agentic workflows and automations]
hue: 170
control: 70
objectives:
  - Identify use cases that can be optimized by agentic workflows or automations
  - Specify decision-making criteria
sources:
  - title: "Microsoft Learn: Design business processes for agentic workflows"
    url: https://learn.microsoft.com/en-us/training/modules/design-business-processes-agentic-workflows/
---

## Name the difficulty, not the wish

"Use AI to manage work" is a wish. Compare: "Prepare a **source-linked summary of recent issues** so **engineering leads** don't have to read every issue **before their weekly planning meeting**." That names an audience, an output, a purpose and the difficulty it removes.

## Fixed rule, agent, or human?

| Work | Best approach |
| --- | --- |
| Checking whether one field is empty | A **fixed rule** (no AI needed) |
| Reading many issues to spot themes; interpreting differently worded requests | **Agentic analysis** |
| Approving a policy change or committing to a deadline | A **human decision** |

> Don't hire a detective to check a checkbox.

## Unclear input versus unclear process

- **Unclear input:** a request says a guide is confusing but doesn't say which page. The workflow can spot the gap and draft a clarification question.
- **Unclear process:** nobody agreed who can approve changes to the guide. Resolve that first. A stronger model can't invent a business policy that doesn't exist.

**Automate a defined process, not an organisational disagreement.**

## Check inputs, outputs and context

Stable inputs have a predictable shape even when the content varies (an issue has a title and description; a report has agreed sections and a period). Look at real examples first. If essential information is often missing, fix the intake. The agent also needs **context** (category definitions, handling guidance) that is current, accessible and authorised. A policy in someone's memory isn't workflow context.

## Decision-making criteria, defined up front

"Write a good report" isn't testable. Better:

- Required sections are present.
- Counts follow the agreed date range and selection rules.
- Significant findings link to source issues.
- Recommendations are separate from recorded facts.
- Missing information is flagged, not invented.

Test with representative inputs, including incomplete and conflicting ones. One fluent result on an easy example proves nothing.

## Weigh value honestly

Compare current effort with the new work automation brings: reviewing outputs, correcting mistakes, maintaining instructions, investigating failures, plus Actions and inference costs. **Illustration:** a 60-minute report becomes 15 minutes of review plus 10 minutes of average correction: 35 minutes saved before maintenance and service costs. Gross time saved isn't net benefit.

## When not to automate

A fixed rule already does it · criteria or ownership are unresolved · the information is unavailable or inappropriate · nobody can evaluate the result · the action exceeds delegated authority · review costs outweigh the benefit. Or **narrow the scope**: preparing information for a decision can be fine while the decision stays with a person.

## Choose a pilot

Choose something **inspectable and containable**, not the biggest process.

| Candidate | Verdict |
| --- | --- |
| Checking whether a page link is present | Predictable; may need only a fixed rule |
| **Summarising similar documentation concerns** | **Strongest start**: interpretation across varied descriptions, bounded and reviewable |
| Approving changes to published policy | Authority decision; keep it human |

Record current effort and common errors before the pilot; compare the same measures during it, including reviewer effort. Hunt for **omissions** too: a report can contain only true sentences and still miss what matters most.

Separate **acceptance requirements** (authorised access, right audience, no invented commitments) from **improvement targets** (less preparation time). Don't average them. End with a clear recommendation: **proceed with a bounded pilot**, **improve the process first**, or **keep the task human-led**.
