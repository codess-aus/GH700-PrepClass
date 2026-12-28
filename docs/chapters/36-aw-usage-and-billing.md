---
title: Agentic Workflows usage and billing
kicker: Chapter 36 · Cost and governance
lede: Estimate with gh aw, cap with max-ai-credits, confirm on the invoice.
hero: github-agentic-workflows-usage-and-billing
alt: "Slide titled GitHub Agentic Workflows usage and billing: two cost components (Actions minutes and AI engine inference), 1 AIC equals one US cent, gh aw logs and gh aw audit commands, and max-ai-credits frontmatter."
domain: [Use GitHub platform features, Human-in-the-loop tasks]
hue: 30
control: 70
objectives:
  - Evaluate budget guardrails
  - Monitor agentic workflow runs
sources:
  - title: "GitHub Agentic Workflows: Frontmatter (max-ai-credits)"
    url: https://github.github.com/gh-aw/reference/frontmatter/
  - title: "GitHub Agentic Workflows: CLI (logs, audit)"
    url: https://github.github.com/gh-aw/setup/cli/
---

## Two cost parts

1. **GitHub Actions minutes** consumed by workflow jobs.
2. **Inference costs** from the AI engine you configured.

For inference, GitHub Agentic Workflows use **AI Credits (AIC)** as a general metric for monitoring and budgeting across engines. **1 AIC = US$0.01.** With the default **GitHub Copilot** engine, AIC maps to AI credits in your Copilot billing. With a **third-party engine**, that provider bills the inference.

## Monitor

| Command | Shows |
| --- | --- |
| `gh aw logs` | Recent workflow runs with duration, token usage and AIC estimates across runs |
| `gh aw audit <run-id>` | One run in depth, including token usage and estimated inference cost |

AIC values are **best-effort estimates** and may not exactly match provider invoices. Verify final charges in your provider's billing dashboard.

## Cap

Set `max-ai-credits` in the frontmatter to cap inference for a single run. The default cap is **1,000 AIC per run**.

```yaml
---
on: daily
max-ai-credits: 200
timeout-minutes: 15
---
```

> Estimate with gh aw, cap with max-ai-credits, confirm on the invoice.

## Exam traps

- A timeout limits time, not credits. Use `max-ai-credits` for spending.
- Third-party engines are billed by their provider, not through Copilot AI credits.
