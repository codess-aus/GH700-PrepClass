---
title: From business intent to agentic workflows
kicker: Chapter 16 · Agentic workflow design
lede: You don't need to write the code. You need to write the intent. Meet GitHub Agentic Workflows as a business designer.
hero: from-business-intent-to-agentic-workflows
alt: "Slide titled Design business processes for agentic workflows: a business intent with purpose, reliable information and clear limits, written in Markdown and compiled to a GitHub Actions workflow, with a weekly issue activity report example."
domain: [Design and implement agentic workflows and automations]
hue: 165
control: 70
objectives:
  - Identify use cases that can be optimized by agentic workflows or automations
sources:
  - title: "Microsoft Learn: Design business processes for agentic workflows"
    url: https://learn.microsoft.com/en-us/training/modules/design-business-processes-agentic-workflows/
  - title: "GitHub Agentic Workflows documentation"
    url: https://github.github.com/gh-aw/
  - title: "GitHub Changelog (2026-10-28): GitHub Agentic Workflows generally available"
    url: https://github.blog/changelog/2026-10-28-github-agentic-workflows-generally-available/
---

## The big idea

Think about where your team's time goes: reading requests, preparing reports, checking documents, hunting for the work that needs attention. An agent can help with all of that. But **"handle the work" is not a workflow.** A useful workflow needs a **defined purpose**, **reliable information** and **clear limits**.

> You don't need to write the code. You need to write the intent.

## What GitHub Agentic Workflows are

**GitHub Agentic Workflows** let you describe repository automation in **Markdown**. The Markdown is compiled into a workflow that runs on **GitHub Actions**, GitHub's automation service. They became **generally available on 28 October 2026**.

Every workflow has two halves:

| Half | Answers | Example (weekly issue activity report) |
| --- | --- | --- |
| **Configuration** (frontmatter) | When it runs, what it can access, what it may change | Weekly schedule; read issues; may create one issue |
| **Instructions** (Markdown body) | What work the agent should do and what good looks like | Summarise the week's issue activity, themes, unresolved questions and recommendations |

## Your role: the business designer

You explain what the process should accomplish and what makes the result acceptable. A technical colleague or a coding agent can help create the files, but **you review whether the implementation matches your intent**. The business owner decides whether the results match the intent.

## The design journey in this course

1. [Choose the right problem](17-right-automation-problem.md): is it worth automating, and does it need an agent?
2. [Map the process](18-map-the-process.md): trigger, inputs, steps, decisions, outputs, exceptions.
3. [Assign decision rights](19-decision-rights.md): agent-owned, human-approved, human-only.
4. [Choose a pattern](20-workflow-patterns.md): triage, reporting, monitoring, review, classification, escalation.
5. [Write the specification](22-workflow-specification.md): a testable contract.
6. [Version and recover](23-version-and-recover.md): treat it as a business asset.
