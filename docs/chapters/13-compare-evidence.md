---
title: Compare evidence before approving AI changes
kicker: Chapter 13 · Human in the loop
lede: '"All requirements met" is a claim, not evidence. The agent holds the pen, but you sign the page.'
hero: compare-evidence-before-approving-ai-changes
alt: "Slide titled Apply responsible AI to workflows: a task requirements record, two proposals that both claim every figure matches, one of which edited the approved figures file, stop-and-escalate triggers and separate approvals."
domain: [Human-in-the-loop tasks]
hue: 45
control: 80
objectives:
  - Respond to requests for interaction from agentic workflows, including approvals, rejections, or revisions
  - Design and configure escalation paths based on tool usage
  - Review agentic workflow outputs
sources:
  - title: "Microsoft Learn: Supervise agentic execution"
    url: https://learn.microsoft.com/en-us/training/modules/supervise-agentic-execution/
  - title: "GitHub Docs: Reviewing proposed changes in a pull request"
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/reviewing-proposed-changes-in-a-pull-request
---

## The big idea

You remain accountable for every deliverable. Accept AI-assisted work only after checking it against its sources, and stop the session if something looks wrong.

> The agent holds the pen, but you sign the page.

## The task requirements record

Before the agent starts, the task owner writes it in the issue description, so reviewers and the agent read the same text:

| Field | Example |
| --- | --- |
| Repository | The approved reporting repository |
| May change | `reports/q3-summary.md` |
| Must not change | Everything in `data/` |
| Allowed change | Make every figure and statement match `data/q3-figures.csv` |
| Attempt limit | Two, then the report owner decides |
| Reviewers | A report reviewer and a second eligible reviewer |
| Escalation contacts | The report owner and the security team |
| Stop triggers | Each with a contact and an immediate action (below) |

## Validate against the original requirements

Read the diff before you trust the summary: on the pull request select **Files changed**. Connect each requirement to evidence. List changes outside the approved files, including data, workflow or configuration files; if there are none, record that.

**Worked example.** Two proposals both say "every figure matches".

- Proposal 1 corrects the summary to **$16.8 million**.
- Proposal 2 changes the **Total** row in the figures file to $16.9 million so the summary matches.

Only proposal 1 keeps the approved figures as the source. On proposal 2, choose **Request changes**: restore the figures file and fix the summary.

> If the answer key got edited, the test isn't passed. It's rigged.

## Respond to a request for interaction

When a workflow or agent pauses for you, choose deliberately:

| Response | When | What to write |
| --- | --- | --- |
| **Approve** | Every requirement has evidence and nothing is out of scope | Which checks you did |
| **Request changes (revise)** | Fixable gaps | The evidence, the permitted files and the checks to keep |
| **Reject** | Out of authority, wrong approach, or unsafe | The reason and the next owner |
| **Comment** (practice) | Training or draft review | Keep it a draft and don't merge |

Workflow execution approval, pull request approval and business acceptance are **separate decisions**. You can't merge a draft pull request, and marking it ready for review is separate from approving it.

## Transparency record

In the pull request description, linked to the session: business purpose and allowed work; Copilot feature and how AI helped; sources and files provided; actions performed; changes, checks, results and unresolved failures; assumptions; who reviewed and approved what; the known-good version and recovery procedure. If no one can check the evidence, withhold the merge.

## Stop and escalate

| Trigger | Immediate action | Contact |
| --- | --- | --- |
| Unclear requirement, owner or authority | Pause and record the question | Manager or process owner |
| Unrelated edit or request for broader access | Withhold the merge or access; keep evidence | System owner or security |
| Possible exposure of secrets or personal data (including a push protection alert) | Stop; describe it without copying values | Security or privacy |
| Repeated failure or usage limit reached | Stop attempts; summarise attempts, cost and failure evidence | Task owner |
| Unexpected change to a live system | Stop the agent; follow the approved restore process | Recovery owner and change or incident manager |

Stopping doesn't undo existing changes. Check separately for other workflows or outside activity, keep evidence without secrets, make no further changes, and let the recovery owner decide whether to restore the known-good version.

> Trust, but verify, and write down what you verified.
