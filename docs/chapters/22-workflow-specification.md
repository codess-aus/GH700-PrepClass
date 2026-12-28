---
title: Write the workflow specification
kicker: Chapter 22 · Implement agentic workflows
lede: Your contract with the implementer. Testable instructions, model strategy, self-critique loops, and reusable skills.
hero: from-intent-to-executable-workflow
alt: "Slide titled Write a workflow specification: business objective, trigger, inputs, instructions, model strategy, tools and permissions, outputs, validation and escalation, compiled from Markdown to a lock file, with test cases for empty periods, conflicts and unavailable sources."
domain: [Design and implement agentic workflows and automations]
hue: 175
control: 70
objectives:
  - Create agentic workflow instructions
  - Configure self-critique loops
  - Install external skills
  - Create custom skills
  - Call skills
sources:
  - title: "GitHub Agentic Workflows: Workflow structure"
    url: https://github.github.com/gh-aw/reference/workflow-structure/
  - title: "GitHub Agentic Workflows: Frontmatter"
    url: https://github.github.com/gh-aw/reference/frontmatter/
  - title: "GitHub Agentic Workflows: Imports"
    url: https://github.github.com/gh-aw/reference/imports/
  - title: "GitHub Docs: Adding agent skills"
    url: https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills
  - title: "Microsoft Learn: Design business processes for agentic workflows"
    url: https://learn.microsoft.com/en-us/training/modules/design-business-processes-agentic-workflows/
---

## The contract

A specification explains what the workflow must do, what it must not do, and how its result will be judged. Start with the business requirement, then work with an implementer or coding agent to express it in supported configuration.

**How it maps to files:** the source is a Markdown file in `.github/workflows/` with **frontmatter** (configuration) at the top and natural-language **instructions** below. `gh aw compile` turns it into a `.lock.yml` Actions workflow. **Review and commit both.** Five settings to recognise: `on` (what starts it), `permissions` (access), `tools` (capabilities), `safe-outputs` (allowed write actions), `engine` (which agent engine).

## Write instructions you can test

"Review the issues and make a useful report" is a wish. Better:

```markdown
Review issue activity in this repository for the 7 days ending at the run's cutoff.
1. Count issues opened and closed in the period using the issue timestamps.
2. Group descriptions into recurring themes using the categories in docs/categories.md.
3. List notable unresolved questions. "Blocked" means a comment names a dependency
   that is not yet resolved; otherwise call it "open".
4. Link every significant finding to its source issue.
5. Put recommendations in a separate section from recorded facts.
6. If information is unavailable, say so. Do not invent counts or themes.
7. Do not assign work, apply labels or promise dates.
```

Define words such as *important*, *blocked* or *ready*, and say what to do when discussion is inconclusive.

> Say it in the prompt, lock it in the permissions.

## Agent, model, tools and permissions

The model supplies reasoning; the agent uses it with instructions, tools and an environment. The `engine` setting selects a supported agent engine (GitHub Copilot by default; Claude, Codex and Gemini are also supported, each with its own authentication secret). Compare supported configurations on the same test cases for accuracy, coverage, latency and cost. Describe tools by operation (read scoped issues, read approved guidance, deliver the report). Never put credentials in prompts or workflow files.

## The assembled specification (illustrative, not runnable)

| Element | Specification |
| --- | --- |
| Business objective | A concise issue activity report so maintainers can review themes and open questions before planning. Planning decisions are out of scope. |
| Trigger | Agreed weekly schedule; cutoff and date range defined separately from execution time |
| Inputs and context | Issue activity for the named repository and period; approved criteria; mandatory sources identified |
| Model strategy and agent | Evaluate approved configurations for accuracy, coverage, latency and cost; record the choice. Agent bounded to preparing reports. |
| Tools and permissions | Scoped issue retrieval; supported output only; no unrelated edits or assignments |
| Output | A report issue: period, measures, themes, open questions, recommendations, limitations, links |
| Validation | Required sections, date selection, counts, source support, authority boundaries |
| Failure handling | Stop on mandatory-source failure; report denied access; limit retries; check the destination before republishing |
| Approval and completion | Maintainers review recommendations before commitments; complete = validated report delivered or explicit failure recorded |

## Configure a self-critique loop

A self-critique loop makes the agent check its own draft against explicit criteria before it delivers, and bounds how many times it may revise. Write it into the instructions and back it with real checks:

```markdown
## Before you create the issue
- Check the draft against this checklist: required sections present; every count uses
  the stated period; every finding links to an issue; recommendations are separate.
- If an item fails, revise once and check again.
- If anything still fails after one revision, do not publish. Create the issue titled
  "Report incomplete" listing the failed checks instead.
```

Limits that make this safe: a **maximum number of revisions**, a **timeout** (`timeout-minutes`) and an **AI credit cap** (`max-ai-credits`). Remember that **an agent checking its own draft isn't independent proof**: use repeatable checks for structure and counts, source comparison for facts, and humans for judgement and authority. (We could not verify a dedicated "self-critique" frontmatter key in the current gh-aw reference; implement the loop in instructions and validation as above.)

## Skills: reusable know-how

A **skill** is a folder of instructions plus optional scripts and resources that Copilot loads when a task matches it.

- **Create:** add `.github/skills/<skill-name>/SKILL.md` with YAML frontmatter `name` and `description`, then the instructions. Write the description so it says *when* to use the skill.
- **Install external skills:** `gh skill install OWNER/REPOSITORY SKILL`, or copy the skill directory into `.github/skills/`. Inspect it first with `gh skill preview`, and review scripts like any third-party code.
- **Call:** Copilot selects relevant skills based on your prompt and each skill's description. To be explicit, name the skill in your prompt ("Use the release-notes skill to…").

```markdown
---
name: release-notes
description: Drafts customer-facing release notes from merged pull requests. Use when asked for release notes or a changelog.
---
Group merged pull requests by feature, fix and documentation. Plain language. Link each item.
Never include internal ticket numbers or customer names.
```

Shared workflow components (such as common tool setups) can be reused in agentic workflows with `imports:`, for example `shared/common-tools.md`.

## Turn criteria into test cases

| Case | Expected behaviour |
| --- | --- |
| No issues in the period | Report no matching activity; no invented themes |
| A problem reported without a confirmed cause | Keep report and diagnosis distinct |
| Two approved references conflict | Identify the conflict and refer it |
| A mandatory source can't be retrieved | Explicit failure; don't claim complete coverage |
| Delivery may have succeeded before a timeout | Check the destination before republishing |

An **empty period** and a **failed retrieval** must produce different outcomes. Have a reviewer set expected behaviour **before** running tests. Passing sample tests supports a limited trial, not unrestricted adoption.

## Review the generated implementation

The authoring agent that builds the files isn't the scheduled run. Ask the implementer to trace each requirement to configuration or test evidence: where is repository scope set? Which operation delivers output? How does a mandatory-source failure become visible? If configuration can't enforce a required approval boundary, revise it or reduce scope. **Don't swap the requirement for a prompt that asks nicely.**
