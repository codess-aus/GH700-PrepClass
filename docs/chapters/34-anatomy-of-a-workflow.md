---
title: Anatomy of an agentic workflow
kicker: Chapter 34 · Implement agentic workflows
lede: Frontmatter is the fence; the Markdown body is the job description. Read a real daily status workflow, its folder structure, and how MCP adds context.
hero: agentic-workflow-yaml-example-slide
alt: "Slide titled Anatomy of an agentic workflow showing a daily repository status report: YAML frontmatter with on daily, read-only permissions, copilot-requests write, network defaults, GitHub tools and a create-issue safe output, followed by Markdown instructions."
domain: [Design and implement agentic workflows and automations]
hue: 180
control: 75
objectives:
  - Create agentic workflow files
  - Configure workflow, schedule, permissions, and output
  - Configure folder structure for an agentic workflow
  - Connect agentic workflows to MCP servers to improve context
sources:
  - title: "GitHub Agentic Workflows: Workflow structure"
    url: https://github.github.com/gh-aw/reference/workflow-structure/
  - title: "GitHub Agentic Workflows: Frontmatter"
    url: https://github.github.com/gh-aw/reference/frontmatter/
  - title: "GitHub Agentic Workflows: Safe outputs"
    url: https://github.github.com/gh-aw/reference/safe-outputs/
  - title: "GitHub Agentic Workflows: Tools and MCP"
    url: https://github.github.com/gh-aw/reference/tools/
  - title: "GitHub Agentic Workflows: Imports"
    url: https://github.github.com/gh-aw/reference/imports/
---

## The example: Daily Repo Status Report

```markdown
---
on: daily
permissions:
  contents: read
  issues: read
  pull-requests: read
  copilot-requests: write
network: defaults
tools:
  github:
    toolsets: [default]
safe-outputs:
  create-issue:
---

# Daily Repo Status Report

Review recent activity in this repository, including issues, pull requests,
discussions and code changes.

Create a GitHub issue summarising what changed in the last 24 hours:
merged pull requests, closed issues and new discussions.

Include any blockers or open questions mentioned in comments, progress
toward visible goals, and recommended next steps for maintainers.

Keep it concise, adjusting the level of detail to how much activity occurred.
```

## Read it like a business designer

| Line | Meaning |
| --- | --- |
| `on: daily` | **Trigger**: runs once a day (a schedule shorthand) |
| `permissions:` … `read` | The agent can look but can't touch contents, issues or pull requests |
| `copilot-requests: write` | Lets the workflow bill Copilot usage through the Actions token ([chapter 37](37-organization-billing.md)) |
| `network: defaults` | Network access limited to the standard allowed list |
| `tools: github:` | Gives the agent a way to read repository information |
| `safe-outputs: create-issue:` | The **one** write action allowed: creating an issue |

> Read everything, write one thing.

The frontmatter answers **when, what access and what output**. The body answers **what work and what a good result looks like**.

## Configure workflow, schedule, permissions and output

- **Schedule:** `on: daily` or `on: schedule: daily` shorthands, or standard cron under `schedule:`. Add `workflow_dispatch:` for manual runs.
- **Permissions:** keep the agent read-only; writes go through safe outputs, which run in separate permission-controlled jobs.
- **Output:** declare only what's needed, e.g. `create-issue`, `add-comment`, `add-labels` or `create-pull-request`. A safe output publishes to the repository's audience; it isn't a private draft.
- **Limits:** `timeout-minutes` bounds run time; `max-ai-credits` caps inference per run (default 1,000 AI credits).

## Folder structure

```text
.github/
└── workflows/
    ├── daily-status.md          # agentic workflow source (frontmatter + instructions)
    ├── daily-status.lock.yml    # compiled GitHub Actions workflow (generated, don't edit)
    ├── issue-triage.md
    ├── issue-triage.lock.yml
    └── shared/
        └── common-tools.md      # reusable component pulled in with imports:
```

- Use descriptive **kebab-case** names, no spaces.
- **Commit both** the `.md` source and the `.lock.yml`.
- Only **frontmatter** changes require `gh aw compile`; the Markdown body is loaded at runtime and can be edited directly.
- Reuse shared configuration with `imports:` (for example `shared/common-tools.md`). Repository-wide settings can live in `.github/workflows/aw.json`.

## Connect to MCP servers for richer context

The **Model Context Protocol** lets the agent call tools from external systems: a ticketing system, a policy database, documentation. In agentic workflows, MCP servers are configured under `tools:` in the frontmatter, alongside the built-in `github` tool, with an explicit list of allowed tools.

Use MCP when the workflow repeatedly needs **current** information from outside the repository. Keep MCP tools read-only unless writes are essential, store credentials as secrets (never in the file), and review what each server can reach. See [chapter 12](12-least-privilege.md) for when MCP is worth it.

## Try it (30 minutes, practice repository)

1. Install the CLI extension and authenticate (`gh auth status` should succeed).
2. Create `.github/workflows/daily-status.md` with the example above.
3. Run `gh aw compile` and confirm `daily-status.lock.yml` appears.
4. Commit both files to the default branch, then `gh aw run daily-status`.
5. **Expected result:** one new issue titled with today's status. **Troubleshooting:** if Copilot requests fail, check the organisation's Copilot CLI billing policy or configure `COPILOT_GITHUB_TOKEN` ([chapter 37](37-organization-billing.md)).
6. **Clean-up:** disable the workflow in the Actions tab if you don't want daily issues.
