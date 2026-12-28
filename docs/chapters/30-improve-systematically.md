---
title: Improve systematically
kicker: Chapter 30 · Resolve failures and improve
lede: Fix the cause, not the number. One change, one measurement, one record.
hero: improve-systematically
alt: "Slide titled Improve systematically: find the failure pattern, match the change to the cause, keep controls active, record version and validate, with an improvement cycle."
domain: [Human-in-the-loop tasks]
hue: 175
control: 80
objectives:
  - Interact with agentic workflows to resolve failures
  - Ensure that agentic workflows meet requirements
sources:
  - title: "Microsoft Learn: Prove agentic workflow value"
    url: https://learn.microsoft.com/en-us/training/modules/prove-agentic-workflow-value/
  - title: "GitHub Docs: About Copilot Automations"
    url: https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-automations
  - title: "GitHub Docs: About Copilot Memory"
    url: https://docs.github.com/en/copilot/concepts/prompting-and-context/copilot-memory
---

## Find the pattern first

When a workflow fails repeatedly, use data and run records to look for the cause: context, permissions, tools, instructions, model output or business requirements. Treat your explanation as a hypothesis to test. A **pattern** is a recurring problem with one shared cause that maps to one thing you can change. If failures point to different causes, split them. One high-impact incident (sensitive data exposed, a disallowed action) justifies **immediate containment** first.

## Match the change to the cause

| Cause | Change | Measure |
| --- | --- | --- |
| Claims without a source | Add "Name the source for every claim, or mark it unsupported" to `.github/copilot-instructions.md` (needs write access and a commit) | Accuracy |
| Missing context (an unattached draft) | Attach it in the issue or prompt | Completeness |
| A tool fails or times out | Check the tool's setup before switching models | Recovery rate and running time |
| Denied permissions | The access owner decides whether the task needs it, or narrow the task | Exception rate |
| Weak answers despite the right sources | Small approved model trial, same model for every request | Quality and cost per accepted outcome |
| Unclear requirement (rounding rules) | Comment on the issue and @mention the report owner, who decides | Rework rate |

**Keep every check on.** Turning a check off improves the numbers by hiding problems.

> Fix the cause, not the number.

## Gates, boundaries, escalation and rollback

An **approval gate** needs a person's authorisation before a significant action. A **workflow boundary** defines permitted data, files, actions, time and spending. An **escalation rule** names who handles exceptions and when work must stop. A **rollback plan** states who can restore the previous approved version and when. Add approvals where trial evidence shows a boundary was exceeded, not everywhere.

## One change at a time

Change two things and the numbers move, but you won't know why. Keep a change record in the issue: original version and suspected cause, prompt or instructions and context, tool and model versions, permissions, gates and owner, date and configuration commit, acceptance criteria and rollback plan. Test new, similar requests with the same definitions, checklist and costs. Keep **five to ten past requests with accepted answers** and rerun them after each change to catch regressions.

## Automation proposals and memory

- **Copilot Automations** can propose improvements to prompts, tools or triggers based on outcomes; a person reviews each by default (**Agents → Automations** → open the automation). During a controlled trial, review every proposal and keep any option to apply proposals automatically **off**. Record the revision from the automation's revision history.
- **Copilot Memory**, when enabled, carries repository facts and preferences between runs, so context can shift even if nobody edited the task. Check **Settings → Copilot → Memory**; review stored memories if results shift unexpectedly.
- If source figures are revised, recheck with the same checklist: acceptance against old figures doesn't carry over.

> One change, one measurement, one record.
