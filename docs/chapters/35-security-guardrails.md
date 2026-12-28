---
title: Security guardrails in Agentic Workflows
kicker: Chapter 35 · Implement agentic workflows
lede: Read by default, write through controls, review the result. Four layers of defence, and why "safe" doesn't mean "right".
hero: security-guardrails-in-github-agentic-workflows
alt: "Slide titled Security guardrails in GitHub Agentic Workflows: an isolated agent runtime, a validation gateway with safe outputs and threat detection, controlled downstream jobs, and role-based governance."
domain: [Design and implement agentic workflows and automations, Human-in-the-loop tasks]
hue: 40
control: 80
objectives:
  - Respond to requests for interaction from agentic workflows, including approvals, rejections, or revisions
  - Implement agent guardrails
sources:
  - title: "GitHub Agentic Workflows: Safe outputs"
    url: https://github.github.com/gh-aw/reference/safe-outputs/
  - title: "GitHub Agentic Workflows: Triggers (roles, manual-approval)"
    url: https://github.github.com/gh-aw/reference/triggers/
  - title: "GitHub Agentic Workflows: Compliance patterns"
    url: https://github.github.com/gh-aw/reference/compliance-patterns/
---

## Four layers

| Layer | What it does |
| --- | --- |
| **1. Isolated agent runtime** | Read-only access by default, firewalled networking, approved tools only, in an isolated GitHub Actions environment |
| **2. Validation gateway** | Writes (create issue, add comment, open pull request) are only allowed through **safe outputs** declared in the frontmatter, and proposed outputs are scanned by **agentic threat detection** before they're applied |
| **3. Controlled downstream jobs** | Sensitive credentials stay in separate jobs, not exposed to the agent; permitted writes happen there |
| **4. Governance** | Role-based access restricts who can trigger or modify workflows; required reviews and merge controls keep people in charge |

> Read by default, write through controls, review the result.

## Safe doesn't mean right

**A safe output does not guarantee factual accuracy or business approval.** Safe means it stayed inside the lines. Someone still has to check the content.

## Human approvals inside a workflow

- **`on.manual-approval`** names a **protected environment**. The run waits until a required reviewer for that environment approves. Reviewers must actually be configured on the environment, or nothing is enforced.
- **Responding:** reviewers open the waiting run and choose **Review deployments → Approve** or **Reject**, ideally with a comment. Reject when scope, evidence or authority is wrong.
- **Revisions:** comment on the issue or pull request the workflow produced, or update the instructions through a reviewed pull request and re-run.
- **`on.roles`** is an exact-match allowlist of who can trigger the workflow.
- A documented human-review pattern: research → issue → **human assignment** → independent pull request review.

## Exam traps

- A prompt that says "wait for approval" isn't a gate. An environment protection rule or a required review is.
- Threat detection checks outputs for unsafe content; it doesn't check whether a report is correct.
- Approving a workflow run, approving a pull request and accepting the business result are three separate decisions.
