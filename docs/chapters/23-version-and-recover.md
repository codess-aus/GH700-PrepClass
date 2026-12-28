---
title: Version workflows and recover safely
kicker: Chapter 23 · Implement agentic workflows
lede: If it isn't versioned, it isn't managed. Ownership, review, branch policies, known-good versions and a recovery plan.
hero: versioned-workflows-safe-recovery
alt: "Slide titled Version the workflow: a controlled change lifecycle (describe, assess, update and compile, review, test, approve, observe), reviewing source and lock files together, preserving a known-good configuration, and recovering safely with revert and a manual fallback."
domain: [Use GitHub platform features, Design and implement agentic workflows and automations]
hue: 200
control: 75
objectives:
  - Recommend branch strategies and policies
  - Utilize the GitHub platform for collaboration
sources:
  - title: "GitHub Docs: Managing and standardizing pull requests (rulesets, protected branches)"
    url: https://docs.github.com/en/pull-requests/reference/managing-and-standardizing-pull-requests
  - title: "GitHub Docs: About code owners"
    url: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners
  - title: "GitHub Agentic Workflows: Workflow structure"
    url: https://github.github.com/gh-aw/reference/workflow-structure/
---

## The big idea

A workflow's instructions and configuration affect a business process, so changes need ownership, review and a record. A **commit** records a set of changes; a **pull request** proposes integrating them into the shared version.

> If it isn't versioned, it isn't managed. It's just vibes with a schedule.

## Ownership and change records

Name the **business owner** (purpose and acceptance criteria) and the **technical maintainer** (configuration and operation). One person can hold both; never leave either implicit. For each meaningful change, record: the problem and intended improvement, the behaviour that should change, what must stay unchanged in behaviour, access and outputs, test evidence and limitations, and who reviewed and accepted it.

"Improve reporting" is too vague. "Add source links to significant findings while preserving the reporting period, required sections and permissions" gives reviewers something to inspect.

## Branch strategies and policies

| Recommendation | Why |
| --- | --- |
| **Short-lived feature branches** off the default branch, merged by pull request | Every change gets a review surface and a record |
| **Protect the default branch** with a ruleset or branch protection | Block direct pushes and force pushes |
| **Require pull request reviews** (and code owner review) | A person approves before anything lands; Copilot can't push to the default branch anyway |
| **Require status checks** (tests, `gh aw compile` freshness, linters) | Automated evidence before merge |
| **CODEOWNERS** for `.github/workflows/`, `.github/agents/`, `.github/skills/` | The right maintainer reviews automation changes |
| **Rulesets** across many branches or repositories | Apply consistent policy at scale; see who can bypass |
| **Draft pull requests** for work in progress | Can't be merged until marked ready |

`CODEOWNERS` can live in `.github/`, the repository root or `docs/` (searched in that order). Code owners need write access. Treat **who can bypass** a rule as part of the policy.

## Review source and compiled file together

GitHub's documented update process: edit the Markdown source → recompile → review and commit **both** the source and the `.lock.yml`. Use **Files changed**. Review instruction changes against the business requirement; ask the maintainer to explain generated configuration. Involve the right owner if permissions or publication behaviour expand. Run regression checks: a clearer report may have lost its limitations section.

**Some changes are bigger than they look.** Adding recommendations changes content. Letting the workflow *assign* those recommendations changes **authority**. Review them separately. Broadening a trigger, switching a reference source or changing a model also matter.

## Preserve a known-good configuration

An identifiable, reviewed, tested state with understood limitations: record its **commit**, dependencies and validation evidence. "The version that worked last week" is not enough.

After a change, inspect execution (**Actions** → the run → jobs and logs) **and** output quality. A successful run doesn't prove the report is accurate; a failed run may still have produced output.

## Reuse with review

Reusable Actions workflows centralise execution logic; imported agentic workflows (`gh aw add`) give you sources to adapt. For either, inspect ownership, trust, permissions, outputs, dependencies and update behaviour. **Reuse doesn't transfer another team's authorisation to yours.** Test upstream updates; preserve intentional local changes.

## Plan how to recover

GitHub's **Revert** button creates a **new pull request** reversing a merged one, where available and permitted. Revert proposes a reversal; it doesn't instantly restore operations, retract a published report, undo a business decision or stop a running execution. Recovery may mean: pause the workflow → restore the accepted configuration → correct affected outputs → retest → resume. Keep a **manual fallback** so the business keeps moving.

**Lifecycle:** describe → assess impact → update and compile → review → test → approve → observe.
