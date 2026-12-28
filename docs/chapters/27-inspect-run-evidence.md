---
title: Inspect run evidence and steer live runs
kicker: Chapter 27 · Supervise and monitor
lede: The agent says success. Now prove it. Read runs and sessions, steer a workflow while it's running, stop it, and keep evidence that outlives retention.
hero: inspect-run-evidence
alt: "Slide titled Inspect run evidence: evidence in order (run summary, jobs and steps, logs, artifacts, session spend), an evidence record with one row per request, and log retention."
domain: [Human-in-the-loop tasks]
hue: 200
control: 80
objectives:
  - Monitor agentic workflow runs
  - Interact with an agentic workflow while it is running
  - Stop an agentic workflow that is running
  - Interact with agentic workflows to resolve failures
  - Review custom agent activities
sources:
  - title: "GitHub Docs: Managing agent sessions (steer, stop, archive)"
    url: https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/manage-and-track-agents
  - title: "GitHub Docs: Canceling a workflow"
    url: https://docs.github.com/en/actions/how-tos/manage-workflow-runs/cancel-a-workflow-run
  - title: "GitHub Docs: Disabling and enabling a workflow"
    url: https://docs.github.com/en/actions/how-tos/manage-workflow-runs/disable-and-enable-workflows
  - title: "GitHub Agentic Workflows: CLI (logs, audit, run)"
    url: https://github.github.com/gh-aw/setup/cli/
---

## Vocabulary

"Workflow" means two things here. **Your team's workflow** is how your team uses an agent. A **GitHub Actions workflow** is a set of automated steps GitHub runs.

- A **run** is one execution. A **job** is a set of steps in a run. A **step** is one task. **Logs** record messages. **Artifacts** are files the run saves.
- Copilot sessions started by assigning an issue to Copilot or mentioning `@copilot` on a pull request run on GitHub Actions, so they have run records. So do GitHub Agentic Workflows. Cloud sandbox sessions have a **session log** instead.

## Monitor runs

1. **Actions** tab → choose the workflow in the sidebar → open a run. Each run shows trigger, branch, date and duration.
2. On **Summary**, record **Status**, **Total duration**, the commit and the URL. Check **Artifacts** and **Annotations** (errors or cancellations). Record the run's commit separately from the output version you reviewed.
3. **Run details → Usage** shows each job's run time (not necessarily the billed amount; ask the billing manager).
4. Open a job, expand steps and use **Search logs**. It only searches expanded steps, so an empty result proves nothing. Select a line number to copy a shareable URL.
5. For agentic workflows, `gh aw logs` lists recent runs with duration, token usage and AI credit estimates; `gh aw audit <run-id>` digs into one run.
6. For agent sessions: **Agents** tab or **Sessions** in the Copilot sidebar. **View message info** shows model and credits; **Session spend** totals the session; **Tokens** shows input and output; **Environment** shows where it ran.

## Interact while it's running

- **Steer a Copilot session:** type a follow-up in the prompt box below the session log. Copilot applies it after its current tool call. Each steering message uses AI credits; steering isn't available for third-party coding agents.
- **Comment on the pull request** with `@copilot` to request revisions on an agent's pull request.
- **Approve or reject waiting steps:** runs that need approval (for example workflows on Copilot's pull requests, or an environment with required reviewers such as one named in `on.manual-approval`) wait for someone with the right access to **Review deployments → Approve** or **Reject**.

## Stop a running workflow

| What's running | How to stop |
| --- | --- |
| A Copilot cloud agent session | **Stop session** in the session log viewer (ends the run; keeps commits already pushed) |
| An Actions or agentic workflow run | Open the run → **Cancel workflow**, or `gh run cancel <run-id>` |
| Future scheduled runs | **Actions → workflow → ⋯ → Disable workflow** (or `gh workflow disable`) |
| A Copilot Automation | Pause or edit it under **Agents → Automations**; per-run credit limits stop a run at its cap |

Stopping doesn't undo outputs already produced. Check for issues, comments or pull requests created before the stop.

## Resolve failures

1. Read the **annotations** and the failing **step's log** first.
2. Classify the failure: missing context, tool failure or timeout, denied permission, unclear requirement, or weak output with the right sources ([chapter 30](30-improve-systematically.md) maps each to a fix).
3. Fix one cause, then **Re-run failed jobs** or re-run the workflow (`gh aw run <workflow>` for agentic workflows). Reruns count toward usage.
4. If a delivery may have succeeded before a failure, **check the destination** before re-running so you don't publish twice.

## Keep an evidence record

One row per request in a shared spreadsheet: request and acceptance criteria; run URL, date, attempt number, workflow version and commit (or session link and output version); links to outputs, jobs and steps; agent and model only when the evidence names them; tool actions, errors, review and correction minutes, interventions; the owner's decision. Mark missing evidence as **"unavailable"**, never as zero or "passed". Keep secrets and personal data out.

**Evidence expires.** Actions logs and artifacts have a retention period (**Settings → Actions → General**), and changes apply only to new logs. Workflow authors can set `retention-days` per artifact; the Actions artifacts REST API returns `expires_at`. If evidence must outlast retention, save what's needed in the approved location with the run URL and attempt number.

> If you can't trace it, you can't trust it.
