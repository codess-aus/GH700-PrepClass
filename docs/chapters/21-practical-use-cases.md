---
title: Five practical agentic workflow use cases
kicker: Chapter 21 · Agentic workflow design
lede: Issue triage, CI investigation, status reporting, documentation upkeep and test coverage. Where agentic workflows earn their keep.
hero: five-practical-agentic-workflow-patterns
alt: "Slide titled Five practical agentic workflow patterns: issue triage, CI investigation, status reporting, documentation updates and test coverage, each flowing through triggers, approved context, agent reasoning, declared safe outputs and human review."
domain: [Design and implement agentic workflows and automations]
hue: 160
control: 70
objectives:
  - Identify use cases that can be optimized by agentic workflows or automations
  - Align agentic workflows with common design patterns
sources:
  - title: "GitHub Agentic Workflows documentation"
    url: https://github.github.com/gh-aw/
  - title: "GitHub Agentic Workflows: Safe outputs"
    url: https://github.github.com/gh-aw/reference/safe-outputs/
---

## What can you automate?

GitHub's documented examples map neatly onto the patterns from [chapter 20](20-workflow-patterns.md):

| Use case | Pattern | Typical trigger | Declared safe output | Human checkpoint |
| --- | --- | --- | --- | --- |
| **Issue triage**: label incoming issues by type and priority, ask for missing details | Triage + classification | `issues: opened` | `add-labels`, `add-comment` | Maintainer reviews labels; humans assign owners |
| **CI investigation**: read a failed run's logs and suggest a fix | Review | Workflow run failed | `add-comment` or `create-issue` | Engineer decides whether to apply the fix |
| **Status reporting**: daily or weekly repository summary | Reporting | `schedule: daily` | `create-issue` | Maintainers act on recommendations |
| **Documentation updates**: keep docs in step with code changes | Review + proposal | Push to the default branch | `create-pull-request` | Required review before merge |
| **Test coverage**: find untested code and propose tests | Review + proposal | Schedule or manual | `create-pull-request` | Code owners review |

## Why these work

Each one is **repetitive**, has **varied input** that needs interpretation, produces a **reviewable output** (an issue, comment, label or pull request), and leaves **commitments** with people. That's the sweet spot: less scripting, more steering.

## Four benefits to remember

1. **Automate repetitive repository work** in natural language.
2. **Reduce workflow complexity**: Markdown instructions instead of a procedural script for every scenario.
3. **Keep human review in the loop**: outputs are reviewable issues, comments and pull requests; you control approvals and merges.
4. **Run agents with layered security**: firewalled containers, read-only tokens by default, and writes limited to declared safe outputs checked by threat detection ([chapter 35](35-security-guardrails.md)).

## Where Copilot Automations fit

Not every recurring task needs a workflow file. **Copilot Automations** (repository **Agents → Automations**) run a prompt on a schedule, event or API call with chosen tools and AI credit limits. Compare the options in [chapter 33](33-traditional-vs-agentic.md).

## Try it (10 minutes)

For your own team, fill in one row of the table above for a real recurring task. If you can't name the human checkpoint, the design isn't ready.
