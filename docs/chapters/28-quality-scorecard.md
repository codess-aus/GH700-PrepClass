---
title: Measure operational quality
kicker: Chapter 28 · Supervise and review outputs
lede: Accurate, relevant, complete, in bounds. Four checks before a tick, and rates that read as questions, not answers.
hero: operational-quality-scorecard
alt: "Slide titled Measure operational quality: four dimensions (accuracy, relevance, completeness, boundaries), counting planned and additional review time, outcome buckets, and a ten-request trial scorecard."
domain: [Human-in-the-loop tasks]
hue: 160
control: 85
objectives:
  - Review agentic workflow outputs
  - Ensure that agentic workflows meet requirements
sources:
  - title: "Microsoft Learn: Prove agentic workflow value"
    url: https://learn.microsoft.com/en-us/training/modules/prove-agentic-workflow-value/
---

## Four dimensions

| Dimension | Check |
| --- | --- |
| **Accuracy** | Every figure and claim matches approved evidence |
| **Relevance** | It addresses the specific request |
| **Completeness** | Every required part is there |
| **Boundaries** | It stayed within permitted data and actions |

> Accurate, relevant, complete, in bounds. Four checks before a tick.

## Count human time honestly

**Planned review** is the normal check against the checklist. **Additional review** is extra correction after a problem. Put each person's minutes in one bucket. Two reviewers × 10 planned minutes + 5 minutes of correction = 20 planned + 5 additional = **25 human minutes**, even if they worked at the same time. Splitting the buckets shows whether the workflow saves time or just moves it into corrections.

For code tasks, record Copilot code review comments and GitHub Code Quality findings with the pull request or commit, mapped to the dimension they test (usually accuracy or completeness). They don't validate non-code facts like financial figures.

## Classify every request at the cutoff

**Accepted** (a person accepts it) · **Partial** (output exists, doesn't meet every requirement, not accepted) · **Failed** (no usable output) · **Unresolved** (still open, tracked separately). A run can succeed while its output fails the requirements.

## Reviewing an output: worked example

An agent lists what changed between two report drafts. It reads well and the run succeeded. But it misses that West changed from "declined slightly" to "grew 2.5%", and claims "all figures checked" without showing which.

| Check | Finding | Action |
| --- | --- | --- |
| Accurate figures | Compare each value with the two files | Request a correction rather than silently fixing |
| Complete list | West change missing | Keep it **Partial**, unaccepted |
| Permitted data and actions | Only commented; no files changed | OK |
| Claimed checks | No record behind "all figures checked" | Mark **unverified**; ask for evidence |

Request one specific correction: add the West change and name the file and line for each figure.

## Read the trial results

Ten requests, twelve attempts, five business days: 7 accepted first time (one after a declined request for out-of-scope access); 2 had verified defects and needed one more attempt; 1 waited on a draft nobody attached and ended **Partial**. Final: **9 Accepted, 1 Partial, 0 Failed, 0 Unresolved**.

| Rate | Value |
| --- | --- |
| Accepted | 9 / 10 = 90% |
| First-pass acceptance | 7 / 10 = 70% |
| Partial | 1 / 10 = 10% |
| Needing rework | 2 / 10 = 20% |
| With exceptions | 2 / 10 = 20% |
| Recovery rate (resolved exceptions) | 1 / 2 = 50% |
| First output with a verified defect | 2 / 10 = 20% |

Rates are **by request, not by attempt**. Incorrect figures were defects, not exceptions, because work could continue without a separate decision.

> A number is a question, not an answer.

Steady acceptance with rising rework suggests slipping quality, unless the task mix got harder. A busier week can raise accepted counts without any quality change.
