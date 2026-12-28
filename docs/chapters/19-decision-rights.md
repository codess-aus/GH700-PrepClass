---
title: Decision rights and approval pathways
kicker: Chapter 19 · Human in the loop
lede: A recommendation is not a permission slip. Decide who decides, where humans must judge, and how escalation really works.
hero: decision-rights-and-approval-pathways
alt: "Slide titled Define decision rights: agent-owned, human-approved and human-only decisions, the four parts of an approval point, three exception responses (clarification, escalation, stop), and technical access matched to authority."
domain: [Human-in-the-loop tasks, Design and implement agentic workflows and automations]
hue: 45
control: 85
objectives:
  - Identify critical decision points where human judgment is required
  - Specify decision-making criteria
  - Design and configure escalation paths based on tool usage
sources:
  - title: "Microsoft Learn: Design business processes for agentic workflows"
    url: https://learn.microsoft.com/en-us/training/modules/design-business-processes-agentic-workflows/
  - title: "GitHub Agentic Workflows: Safe outputs"
    url: https://github.github.com/gh-aw/reference/safe-outputs/
  - title: "GitHub Agentic Workflows: Triggers (roles, manual-approval)"
    url: https://github.github.com/gh-aw/reference/triggers/
---

## Three categories of decision

| Category | Meaning | Example |
| --- | --- | --- |
| **Agent-owned** | The agent completes a bounded decision without case-by-case approval | Grouping issue descriptions into draft themes using agreed criteria |
| **Human-approved** | The agent prepares a proposal; a person authorises the controlled action | Proposing documentation edits in a pull request that needs a required review before merging |
| **Human-only** | An authorised person decides; the agent may only organise information | Approving a policy exception or committing a team to a deadline |

These are design categories, not GitHub settings. Your implementation must support them with real controls.

> A recommendation is not a permission slip.

## Where human judgment is critical

Assign rights by **consequence**, **evidence** and **reversibility**. Human judgment is required at points that are irreversible, external, financial, policy-setting, involve sensitive data, or commit people's time. Agent confidence is never a substitute for delegated authority.

Be precise about the action: **recommending a category, applying a label, assigning an owner and promising a response are four different things.** Permission for one isn't permission for the others.

## An approval point has four parts

1. The **exact action** being authorised.
2. The **person or role** who can authorise it.
3. The **evidence** that person reviews.
4. What happens after **approval, rejection or no response**.

A prompt saying "wait for approval" is **not** an approval mechanism. Ask the implementer to show how the action is blocked while approval is pending, for example a required pull request review, or `on.manual-approval` in an agentic workflow, which names a protected environment whose required reviewers must actually be configured. If no mechanism exists, keep the action manual.

## Clarification, escalation, stopping

| Response | Purpose | Example |
| --- | --- | --- |
| **Clarification** | Ask for a missing fact | Which page does this documentation issue concern? |
| **Escalation** | Refer a decision beyond the workflow's authority or expertise | Conflicting approved instructions → policy owner |
| **Stopping** | Prevent work when a mandatory condition fails | A mandatory source couldn't be read → don't publish a "complete" report |

An escalation includes the source item, the unresolved question, the reason for referral, and what was done or withheld, sent to a named role through a recorded handoff. **Notification is not resolution.** Define stop conditions in advance: denied access, unavailable mandatory source, failed validation after the allowed attempts, a request outside scope. Stopping produces an explicit **failure or pending** state, never a success message.

## Match authority to technical access

GitHub documents **read-only access by default** for agentic workflows, with controlled writes through declared **safe outputs** such as creating an issue. But a safe output doesn't guarantee accuracy or human approval: creating a report issue still publishes to that repository's audience. Review instructions, tool access, permissions and allowed outputs together. `on.roles` restricts who can trigger a workflow.

## Escalation paths based on tool usage

Tie escalation to what the agent is trying to do: read-only tools proceed; writes go only through declared safe outputs; anything needing a tool or permission that isn't declared fails and is reported to the maintainer; actions with external effect route to a human-only gate. See the tool-based escalation table in [chapter 12](12-least-privilege.md).

## Give reviewers a real decision

"The agent recommends this" transfers little but confidence. For a documentation change, show the original concern, the proposed wording, the relevant guidance and unresolved assumptions, so the reviewer can **accept, request a revision or reject with a reason**. Route policy decisions to the policy owner. If a proposal changes after review, decide whether it needs renewed approval.

## Competing instructions and urgency

An issue that asks the reporting agent to "assign this now" is information to evaluate, **not permission to expand the workflow**. "It's urgent" justifies faster escalation, not a different decision-maker.

## Define what pending means

Distinguish **completed preparation**, **awaiting a human decision** and **failed execution**. If review gets no response, set a reminder or referral route. **Don't treat silence as approval.**
