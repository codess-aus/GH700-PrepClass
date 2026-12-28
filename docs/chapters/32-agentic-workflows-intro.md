---
title: Meet GitHub Agentic Workflows
kicker: Chapter 32 · Implement agentic workflows
lede: Automate repetitive repository work with natural-language instructions, carried out by AI coding agents inside GitHub Actions.
hero: github-agentic-workflows-secure-execution-pipeline
alt: "Pipeline slide titled GitHub Agentic Workflows: issue triage, CI failures, status reports, documentation and test coverage enter a workflow written in Markdown, compiled to GitHub Actions, run by a coding agent behind a security boundary, producing reviewable outputs."
domain: [Design and implement agentic workflows and automations]
hue: 185
control: 75
objectives:
  - Create agentic workflow files
  - Identify use cases that can be optimized by agentic workflows or automations
sources:
  - title: "GitHub Changelog (2026-10-28): GitHub Agentic Workflows generally available"
    url: https://github.blog/changelog/2026-10-28-github-agentic-workflows-generally-available/
  - title: "GitHub Agentic Workflows documentation"
    url: https://github.github.com/gh-aw/
  - title: "GitHub Agentic Workflows: CLI"
    url: https://github.github.com/gh-aw/setup/cli/
---

## The one-liner

> Automate repetitive repository work with natural-language instructions, carried out by AI coding agents inside GitHub Actions.

**What they are:** AI-powered repository automations you define in **Markdown** and run as **GitHub Actions** workflows. Traditional automation is fixed if-then rules; agentic workflows use a coding agent to understand context, weigh decisions and propose meaningful actions. You still define the guardrails in the frontmatter: **triggers, permissions and safe outputs**.

> You write the intent in plain English, and the guardrails keep it honest.

## Which agents can do the work?

Choose with the `engine` property in the frontmatter:

| Engine | Note |
| --- | --- |
| **GitHub Copilot** | The default if you don't specify one; needs a Copilot plan |
| **Anthropic Claude** | Needs its own authentication secret |
| **OpenAI Codex** | Needs its own authentication secret |
| **Google Gemini** | Needs its own authentication secret |

## Prerequisites

1. GitHub Actions enabled for the repository.
2. An account with an AI engine (Copilot, Claude, Codex or Gemini).
3. GitHub CLI installed and authenticated, plus the `gh aw` extension.

## The four verbs

1. **Define** a Markdown file in `.github/workflows/` with frontmatter and instructions.
2. **Compile** it with `gh aw compile` into a `.lock.yml` GitHub Actions workflow.
3. **Commit** and push **both** files to the default branch.
4. **Run** it on its trigger, from the web interface, or with `gh aw run <workflow>`.

> Define, compile, commit, run.

Useful CLI commands: `gh aw add` installs a workflow from another repository; `gh aw logs` and `gh aw audit` inspect runs and costs ([chapter 36](36-aw-usage-and-billing.md)).

## Where to next

- [Chapter 33](33-traditional-vs-agentic.md): traditional workflows vs agentic workflows vs Copilot Automations, including triggers, prompts, models and tools.
- [Chapter 34](34-anatomy-of-a-workflow.md): a real workflow file, folder structure, and MCP.
- [Chapter 35](35-security-guardrails.md): the four security layers.
