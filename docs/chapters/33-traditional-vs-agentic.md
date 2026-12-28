---
title: Traditional, agentic, and Copilot Automations
kicker: Chapter 33 · Implement automations
lede: A vending machine or a colleague? Compare fixed workflows, agentic workflows and Copilot Automations, then configure triggers, prompts, models and tools.
hero: traditional-vs-agentic-workflows
alt: "Slide titled Traditional vs agentic workflows: a traditional workflow follows defined steps with predictable rules, an agentic workflow uses natural-language instructions and contextual reasoning, both run in GitHub Actions, with a guide to choosing the simplest automation."
domain: [Design and implement agentic workflows and automations]
hue: 170
control: 70
objectives:
  - Select and configure triggers
  - Configure prompts and models
  - Select and configure tools within automations
  - Identify use cases that can be optimized by agentic workflows or automations
sources:
  - title: "GitHub Docs: About Copilot Automations"
    url: https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-automations
  - title: "GitHub Docs: Creating automations with Copilot cloud agent"
    url: https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/create-automations
  - title: "GitHub Agentic Workflows: Triggers"
    url: https://github.github.com/gh-aw/reference/triggers/
  - title: "GitHub Agentic Workflows: Tools"
    url: https://github.github.com/gh-aw/reference/tools/
---

## Vending machine or colleague?

A **traditional workflow** executes predefined steps. An **agentic workflow** follows natural-language instructions with contextual reasoning. One gives you exactly what you press; the other understands what you meant. Both run in GitHub Actions.

> Less scripting, more steering. And choose the simplest automation that solves the problem.

## Three ways to automate

| | Traditional Actions workflow | GitHub Agentic Workflow | Copilot Automation |
| --- | --- | --- | --- |
| Defined in | YAML in `.github/workflows/` | Markdown (`.md`) compiled to `.lock.yml` | **Agents → Automations** (also the Copilot app, VS Code, REST API) |
| Versioned in Git | Yes | Yes (commit both files) | **No**: stored separately; use its revision history |
| Logic | Fixed steps | Agent follows instructions within frontmatter guardrails | Copilot cloud agent runs your prompt with selected tools |
| Writes | Whatever the token allows | Only declared **safe outputs** | Only the **tools** you select |
| Best for | Predictable rules (fixed checks) | Repository automations needing judgement, with code review of the automation itself | Recurring agent tasks a team wants to set up quickly |
| Availability | All repositories | Repositories with Actions | **Private or internal** repositories; Pro, Pro+, Max, Business, Enterprise |

## Configure triggers

**Copilot Automations:** on a **schedule** (hourly, daily or weekly), when an **issue is created**, when a **pull request is opened** or **synchronized**, when an **issue's status changes** (public preview), and always via the **API** (which can pass extra context into the prompt). Event triggers accept filters such as a search query or changed files. By default, automations **ignore events from users without write access**, to reduce prompt-injection risk.

**Agentic workflows** use standard Actions `on:` syntax plus shorthands: for example `schedule: daily`, `issues: types: [opened]`, `workflow_dispatch` (with typed inputs), and `slash_command` for comment commands. `on.roles` limits who can trigger; `on.stop-after` sets a deadline; `on.manual-approval` requires an environment approval.

```yaml
on:
  issues:
    types: [opened]
  workflow_dispatch:
    inputs:
      topic:
        description: "Research topic"
        required: true
        type: string
```

## Configure prompts and models

- **Automation prompt:** written once; describe the task, the evidence to use, the output, and when to stop. Never include secrets: runs are visible to anyone with read access to the repository.
- **Model:** optionally choose a **model** and **reasoning level**; otherwise the default applies. Start with defaults and step up only with evidence ([chapter 11](11-choose-a-model.md)).
- **Agentic workflow instructions** live in the Markdown body (editable without recompiling); the `engine` frontmatter key selects the agent engine.

## Select and configure tools

- **Automations:** choose **GitHub tools** (for example push changes, update labels, create a pull request, create artifacts, comment on discussions) and tools from the repository's configured **MCP servers**, server by server. **Suggest tools** proposes a set from your prompt. GitHub tools act only in the automation's repository; MCP tools can reach whatever the server's credentials allow, so review each server first.
- **Agentic workflows:** declare capabilities under `tools:` (for example `github:` with `toolsets: [issues]`) and allowed writes under `safe-outputs:`.

> Selecting tools is the main way you control the scope of an automation.

## Ownership and billing

**Personal** automations: only you see and edit them, your identity acts, and you're billed for AI credits. **Shared** automations: the team edits them, Copilot's identity acts, and the repository owner is billed (organisations must allow cloud agent usage billed to the organisation). Actions minutes are billed to the repository owner. Set **per-run, daily, weekly or monthly** AI credit limits ([chapter 9](09-allowances-compute-budgets.md)). Automations inherit the repository's custom instructions, skills, firewall rules, secrets and variables.

## Try it (20 minutes, private practice repository)

1. **Agents → Automations → Create automation**. Type: **Personal**. Trigger: **When an issue is created**, filtered to `label:question`.
2. Prompt: "Read the new issue. If it's missing steps to reproduce or the affected page, comment asking for them. Otherwise add the label `needs-triage`. Do not assign anyone."
3. Tools: comment on issues and update labels only. Per-run limit: 30 AI credits.
4. Open a test issue and watch the run in the session log.
5. **Expected result:** a comment or a label, nothing else. **Clean-up:** disable or delete the automation.
