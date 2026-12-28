---
title: Least privilege, secrets and governance
kicker: Chapter 12 · Cost and governance
lede: If the agent doesn't need it, the agent doesn't get it. Instructions are a request; permissions are a lock.
hero: least-privilege-agent-guardrails
alt: "Slide titled Apply risk controls to agent work: least-privilege boundaries for repository and files, tools and actions, secrets and credentials, mode and tool permissions, guidance versus enforcement, specialised agents and human approval."
domain: [Use GitHub platform features, Human-in-the-loop tasks]
hue: 40
energy: 1.1
control: 70
objectives:
  - Adhere to organizational standards
  - Understand considerations for secrets management
  - Evaluate governance, privacy, usage, and risk controls
  - Identify the characteristics of skills, prompts, and instructions
  - Recommend when to use Model Context Protocol (MCP) servers
  - Implement agent guardrails
  - Design and configure escalation paths based on tool usage
sources:
  - title: "GitHub Docs: Configure secrets and variables for Copilot cloud agent"
    url: https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/configure-secrets-and-variables
  - title: "GitHub Docs: Using secrets in GitHub Actions"
    url: https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets
  - title: "GitHub Docs: About secret scanning"
    url: https://docs.github.com/code-security/concepts/secret-security/about-secret-scanning
  - title: "GitHub Docs: Push protection"
    url: https://docs.github.com/code-security/secret-scanning/push-protection-for-repositories-and-organizations
  - title: "GitHub Docs: Configure MCP servers for Copilot"
    url: https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/configure-mcp-servers
  - title: "GitHub Docs: Adding agent skills"
    url: https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills
---

## The big idea

Limit the agent's access to what the task requires. Checking a report against approved figures does not need client contracts or passwords. Low-risk, approved, reversible actions can run on their own; riskier actions need a person's approval.

> If the agent doesn't need it, the agent doesn't get it.

## Boundaries to check before you start

- **Repository and files:** allow changes only to the files the task needs; list them in the issue; check which files the agent actually changed.
- **Tools and actions:** allow only what's needed to inspect, edit and test. Administrators limit connected tools and internet access. Copilot's firewall allows package-install locations by default, so a task can add outside code; only an administrator can block that.
- **Connected services and credentials:** nothing the task doesn't need.
- **Approval settings:** keep **Require approval for workflow runs** on, and choose **Always ask** under Tool permissions for higher-risk work.

**Built-in protections for Copilot in the cloud:** it can't push to the default branch; it works on its own branch and changes land only after a person reviews and merges; it only gets secrets an administrator adds; workflows on its pull requests wait for approval from someone with write access; a firewall limits internet access; commits name Copilot as author and you as co-author with a link to the session log. These limit what the agent can do. **They don't prove its work is right.**

## Secrets management

- **GitHub Actions secrets** can be scoped to a **repository**, **organisation** or **environment** (environments can add protection rules such as required reviewers).
- **Copilot cloud agent secrets:** repository and organisation **Agents** secrets and variables now replace the old `copilot` Actions environment (existing values were migrated). Values prefixed `COPILOT_MCP_` are only available to MCP servers.
- **Secret scanning** detects exposed credentials; **push protection** blocks pushes that contain detected secrets. If push protection fires, stop, don't copy the value anywhere, and contact security.
- **Never put secret values in prompts, issues, instructions or automation prompts.** Session logs are visible to people who can read the repository. If an agent asks for sensitive data or broader access, stop and escalate.
- Use fictional data for practice, and organisation-approved AI tools rather than personal accounts.

## Governance, privacy, usage and risk controls

| Layer | Who sets it | Examples |
| --- | --- | --- |
| **Enterprise and organisation policies** | Enterprise and organisation owners (organisation can't override enterprise) | Which features, models, MCP servers and previews are allowed; paid usage policy |
| **Repository settings** | Repository administrators | Copilot access, firewall, MCP configuration, required approvals, branch rulesets |
| **Budgets and limits** | Billing managers | Budgets, automation credit limits ([chapter 9](09-allowances-compute-budgets.md)) |
| **Content exclusions and privacy** | Administrators | Keep sensitive paths out of Copilot context |
| **Team agreements** | Task owners | "Never change files in `data/`", attempt limits, stop triggers |

Before enabling any capability, ask: does the task need it? Does it upload or keep information? Could it add usage or charges? Is it a preview? **Turning on a feature never approves a task or caps spending.**

## Organisational standards

Write standing rules once in `.github/copilot-instructions.md` (coding conventions, testing requirements, preferred tools, "cite a source for every figure"). Share custom agents and skills from your organisation's `.github` repository. Use branch rulesets and CODEOWNERS to enforce what instructions can only request ([chapter 23](23-version-and-recover.md)).

## Prompts, instructions, skills and MCP servers

| | What it is | Scope and lifetime |
| --- | --- | --- |
| **Prompt** | The immediate request | One turn |
| **Instructions** | Reusable guidance (repository, path-specific or personal) | Every session in that scope |
| **Skill** | A reusable workflow for a kind of task: a folder with `SKILL.md` (YAML `name` and `description`) plus optional scripts and resources | Loaded when the task matches its description |
| **MCP server** | A maintained connection exposing approved tools or external context | Configured by an administrator |

**None of them** authorises a task, grants extra access, proves an output is correct, or replaces review.

**When to use MCP:** when the team repeatedly needs **current** records from a system outside the repository (for example a policy system that changes often). For a one-time comparison, attaching an approved export is usually enough. Before connecting, settle who can access the source, what data may be shared, which tools are read-only, who approves actions, and the cost impact. Repository administrators configure MCP as JSON under **Settings → Copilot → MCP servers** with an explicit `tools` allowlist, because MCP tools can run autonomously. The GitHub and Playwright MCP servers are enabled for the cloud agent by default.

## Two controls guide, two enforce

| Guide (may not be followed every time) | Enforce |
| --- | --- |
| Repository instructions | Permissions and policies (what the agent can access) |
| Task instructions | Required reviews and checks (what can merge) |

> Instructions are a request. Permissions are a lock.

A required review can block the merge, but it can't stop the agent from making the edit.

## Specialised agents and escalation paths by tool usage

Split work across narrow custom agents: **figures-checker** (read, search), **summary-updater** (read, edit, search), **client-redactor** (removes client names). An orchestrator moves work between them; every handoff is a human checkpoint.

Design escalation around **what the tool is about to do**:

| Tool use | Path |
| --- | --- |
| Read-only tools in scope | Run without asking |
| Edits within the approved files | Allowed; reviewed in the pull request |
| Edits outside approved files, new network destinations, new MCP tools | **Always ask**; route to the system owner |
| Request for a secret or broader access | Stop; escalate to security |
| Irreversible or external actions (publish, send, delete, spend) | Human-only, or an enforced approval gate |

## Keep humans in the loop

Require an owner's decision before irreversible actions, broader access or spending, sensitive-data exposure, unclear requirements, or external sharing. Approvals come in order: someone with write access approves waiting workflows; automated checks and Copilot code review give **evidence**, not approval; eligible reviewers approve the pull request; the task owner accepts the business result.

> Automation does the lifting. People hold the keys.
