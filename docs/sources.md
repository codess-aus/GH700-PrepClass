---
title: Sources and 2026 updates
kicker: Verified 2026-12-28
lede: Every resource this course draws on, plus the 2026 product changes that matter for GH-700, with honest notes on what could not be verified.
control: 70
---

## Microsoft Learn: the course modules

These five modules come from this repository's resources list and underpin the 37-slide transcript.

| Module | Chapters |
| --- | --- |
| [Orchestrate work with GitHub Copilot](https://learn.microsoft.com/en-us/training/modules/work-orchestration-github-copilot/) | 2–7 |
| [Control Copilot costs, model choice and governance](https://learn.microsoft.com/en-us/training/modules/control-copilot-costs-model-choice-governance/) | 8–15 |
| [Design business processes for agentic workflows](https://learn.microsoft.com/en-us/training/modules/design-business-processes-agentic-workflows/) | 16–24 |
| [Supervise agentic execution](https://learn.microsoft.com/en-us/training/modules/supervise-agentic-execution/) | 13, 19, 27, 35 |
| [Prove agentic workflow value](https://learn.microsoft.com/en-us/training/modules/prove-agentic-workflow-value/) | 25–31 |

## The exam

- [Study guide for Exam GH-700](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-700): skills measured and weightings.
- [GitHub Certified: Agentic AI Business Professional](https://learn.microsoft.com/en-us/credentials/certifications/agentic-ai-business-professional/): the credential. Passing score 700.
- The objective list used by the [course map](map.md) is kept in this repository's `docs/topics.md`.

## GitHub Docs and gh-aw reference used to fill gaps

The transcript doesn't cover every objective. These pages supplied the extra material (Projects, issues, pull requests, wikis, branch policies, secrets, sessions, slash commands, checkpoints, custom agents, skills, MCP, Automations, triggers and tools):

- Projects: [Quickstart](https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/quickstart-for-projects) · [Managing access](https://docs.github.com/en/issues/planning-and-tracking-with-projects/managing-your-project/managing-access-to-your-projects)
- Issues and pull requests: [About issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/about-issues) · [Linking a pull request to an issue](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue) · [Pull requests reference](https://docs.github.com/en/pull-requests/reference/pull-requests)
- Wikis: [Adding or editing wiki pages](https://docs.github.com/en/communities/documenting-your-project-with-wikis/adding-or-editing-wiki-pages)
- Branch policies: [Managing and standardizing pull requests](https://docs.github.com/en/pull-requests/reference/managing-and-standardizing-pull-requests) · [About code owners](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners)
- Secrets: [Actions secrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets) · [Copilot cloud agent secrets](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/configure-secrets-and-variables) · [Secret scanning](https://docs.github.com/code-security/concepts/secret-security/about-secret-scanning)
- Copilot: [Copilot on GitHub.com](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github) · [Managing agent sessions](https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/manage-and-track-agents) · [Chat cheat sheet](https://docs.github.com/en/copilot/reference/chat-cheat-sheet) · [Prompt engineering](https://docs.github.com/en/copilot/concepts/prompting-and-context/prompt-engineering) · [Custom agents configuration](https://docs.github.com/en/copilot/reference/custom-agents-configuration) · [Agent skills](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills) · [MCP servers](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/configure-mcp-servers) · [About Automations](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-automations) · [Copilot CLI autopilot](https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/use-autopilot-mode)
- GitHub Agentic Workflows: [Overview](https://github.github.com/gh-aw/) · [Workflow structure](https://github.github.com/gh-aw/reference/workflow-structure/) · [Frontmatter](https://github.github.com/gh-aw/reference/frontmatter/) · [Triggers](https://github.github.com/gh-aw/reference/triggers/) · [Safe outputs](https://github.github.com/gh-aw/reference/safe-outputs/) · [Tools](https://github.github.com/gh-aw/reference/tools/) · [CLI](https://github.github.com/gh-aw/setup/cli/)
- Responsible AI: [Microsoft Learn: What is Responsible AI?](https://learn.microsoft.com/en-us/azure/machine-learning/concept-responsible-ai?view=azureml-api-2) · [Responsible use of Copilot Chat](https://docs.github.com/en/copilot/responsible-use/chat)

## 2026 updates that matter for GH-700

| Date | Update | Source | Status |
| --- | --- | --- | --- |
| 1 June 2026 | Usage-based **AI credit** billing became active, replacing premium request units | [GitHub Changelog](https://github.blog/changelog/2026-06-01-updates-to-github-copilot-billing-and-plans/) | Generally available |
| 2 June 2026 | **GitHub Copilot app**, an agent-native desktop experience, announced | [GitHub Blog](https://github.blog/news-insights/product-news/github-copilot-app-the-agent-native-desktop-experience/) | Announced as a technical preview; check current status |
| 28 October 2026 | **GitHub Agentic Workflows** generally available | [GitHub Changelog](https://github.blog/changelog/2026-10-28-github-agentic-workflows-generally-available/) | Generally available |
| 28 October 2026 | New **Copilot in the cloud** experience on GitHub.com and GitHub Mobile for paid plans; sessions continue across clients | [GitHub Docs](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github) | Available on paid plans |
| 28–29 October 2026 | **GitHub Universe 2026** | [Universe 2026 changelog label](https://github.blog/changelog/label/universe26/) | Event completed |

**Microsoft Build 2026 and Microsoft Ignite 2026:** we could not check announcements from these events on the verification date because they were outside the documentation sources approved for this build. This course makes **no claims** about them. Check Microsoft's event pages before teaching.

## Freshness

- Last verified: **2026-12-28**. Facts were checked against the live pages above on that date.
- Some details could not be confirmed and are flagged where they appear: the current GitHub.com control for **pinning** sessions, a dedicated gh-aw **self-critique** setting, and the Visual Studio Code **checkpoints** page (its site was unreachable from the build environment).
- Workshop commands (`gh aw compile`, `gh aw run`, `gh skill install`) follow the documentation but were **not executed** while building this site, because that needs authenticated accounts and paid plans.
- Example prices, model names and trial results are **illustrative** and come from the course transcript.
