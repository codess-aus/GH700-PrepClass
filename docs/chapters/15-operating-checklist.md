---
title: The accountable operating checklist
kicker: Chapter 15 · Responsible AI
lede: Define it, limit it, check it, own it. Plus Microsoft's six Responsible AI principles applied to everyday agent work.
hero: accountable-operating-checklist
alt: "Slide titled Operating checklist: before starting (requirements, starting model, limited sources, spending and stop triggers) and before accepting (review branch and pull request, verify claims, confirm checks, owner accepts), along Define, Choose, Constrain, Run, Verify, Accept."
domain: [Use GitHub platform features, Human-in-the-loop tasks]
hue: 160
control: 90
objectives:
  - Apply Responsible AI principles
  - Adhere to organizational standards
sources:
  - title: "Microsoft Learn: What is Responsible AI?"
    url: https://learn.microsoft.com/en-us/azure/machine-learning/concept-responsible-ai?view=azureml-api-2
  - title: "GitHub Docs: Responsible use of Copilot Chat"
    url: https://docs.github.com/en/copilot/responsible-use/chat
---

## Two moments matter

**Before starting**

1. Record the task requirements, acceptance criteria, owner and authority to act.
2. Choose a starting model that fits the work, and define the evidence that would justify stepping up.
3. Limit sources, files, tools and connections to what the approved task needs.
4. Set the spending boundary, attempt limit and stop triggers.

**Before accepting**

5. Review the task branch and pull request for unrelated or unauthorised changes.
6. Verify important claims and figures against named approved sources; record uncertainty.
7. Confirm required checks and eligible human reviews are complete.
8. The accountable task owner accepts the business result. Copilot output, tool access and automated checks don't replace that decision.

> Define it, limit it, check it, own it.

## Microsoft's six Responsible AI principles, applied

| Principle | What it means for agent work |
| --- | --- |
| **Fairness** | Check that classifications, priorities and recommendations don't systematically disadvantage a team, customer group or requester. Review samples across groups. |
| **Reliability and safety** | Test with ordinary, boundary and failure cases; set stop conditions; keep a known-good version and a manual fallback. |
| **Privacy and security** | Least privilege; no secrets or unnecessary personal data in prompts, attachments, logs or outputs; approved tools only. |
| **Inclusiveness** | Write outputs people can use: plain language, accessible formats, and room for the people closest to the work to shape the design. |
| **Transparency** | Record what the agent did, with what information, and who decided what. Label AI-assisted content and link the session. |
| **Accountability** | A named human owns each decision. Automation never accepts its own work. |

GitHub's responsible-use guidance for Copilot adds the practical rule behind all six: generated explanations, tests and content can be inaccurate or incomplete, so **review and validate** before you rely on them.

## Exam traps

- "The checks passed" is evidence, not acceptance.
- Turning on a feature or granting a tool is not approval of a task.
- Responsible AI isn't a separate step at the end; it's built into the checklist from the start.

## Try it (10 minutes)

Pick a task you'd like to delegate. Write the eight checklist items for it in an issue. Ask a colleague to read only the issue and tell you what done looks like and when the agent must stop. If their answer differs from yours, fix the issue first.
