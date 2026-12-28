---
title: Bill the organisation, not a personal token
kicker: Chapter 37 · Governance
lede: Use the built-in GITHUB_TOKEN with copilot-requests write, so Copilot usage in agentic workflows bills to the organisation.
hero: enabling-organization-billing
alt: "Slide titled Enabling organization billing: enable Copilot CLI and allow use of Copilot CLI billed to the organization, set copilot-requests write permission, and fall back to COPILOT_GITHUB_TOKEN if the Actions token lacks access."
domain: [Use GitHub platform features]
hue: 165
control: 80
objectives:
  - Evaluate governance, privacy, usage, and risk controls
  - Understand considerations for secrets management
sources:
  - title: "GitHub Agentic Workflows documentation (authentication and GITHUB_TOKEN)"
    url: https://github.github.com/gh-aw/
  - title: "GitHub Docs: Configure secrets and variables for Copilot cloud agent"
    url: https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/configure-secrets-and-variables
---

## The recommendation

For Copilot agentic workflows in **organisation-owned** repositories where the organisation has a Copilot plan, GitHub strongly recommends the built-in **`GITHUB_TOKEN`** from GitHub Actions. It bills to the organisation and avoids a personal access token: better for governance, and nobody's personal token quietly powers a team workflow.

## Two things to set

1. An **organisation administrator** enables **Copilot CLI** and **Allow use of Copilot CLI billed to the organization** in Copilot policy settings. (If Copilot CLI is already enabled, the billing policy is on by default.)
2. In each workflow's frontmatter, add **`copilot-requests: write`** under `permissions`:

```yaml
permissions:
  contents: read
  copilot-requests: write
```

With that set, the Actions token is used for Copilot requests, so you don't need a `COPILOT_GITHUB_TOKEN`.

## Fallback

If the Actions token doesn't have Copilot access from the organisation, the workflow **fails when it sends Copilot requests**. In that case, configure the `COPILOT_GITHUB_TOKEN` secret instead, and treat it like any other secret: least privilege, stored as a secret, never in the workflow file or a prompt.

## Why it matters for the exam

It joins three themes: **billing** (who pays), **secrets management** (avoid long-lived personal tokens) and **governance** (organisation policy controls what runs).
