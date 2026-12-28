---
title: Agents, models and custom agents
kicker: Chapter 4 · Copilot productivity
lede: The agent is how the work gets done; the model is the brain. Then build a specialised custom agent with guardrails.
hero: agent-and-model-task-matching-map
alt: "Slide titled Choose the agent and model. Left: Agent, what can it do, covering tools, environment, resources, instructions, permissions and output. Right: Model, how should it reason, covering complexity, quality, speed, context and cost. Both meet at Match both to the task."
domain: [Enhance productivity by using GitHub Copilot, Use GitHub platform features]
hue: 255
control: 55
objectives:
  - Select an agent
  - Recognize considerations for choosing between models, including unique strengths of each mode
  - Create a custom agent by adding web search to instructions or prompts
  - Save an agent to a GitHub project
  - Implement agent guardrails
  - Review custom agent activities
sources:
  - title: "GitHub Docs: Custom agents configuration reference"
    url: https://docs.github.com/en/copilot/reference/custom-agents-configuration
  - title: "GitHub Docs: Creating custom agents"
    url: https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/create-custom-agents
  - title: "GitHub Docs: Managing agent sessions"
    url: https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/manage-and-track-agents
  - title: "GitHub Docs: Quickstart for GitHub Projects"
    url: https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/quickstart-for-projects
---

## The big idea

> The agent is how the work gets done, and the model is the brain doing the thinking.

- An **agent** decides how Copilot approaches the task: tools, environment, instructions, permitted actions and output.
- A **model** is the AI system that reasons about the task, interprets context and generates responses.

A smarter model doesn't magically give an agent more tools or permissions. And an agent with the right tools won't be equally effective with every model.

## Selecting the agent

Ask what the task requires: which tools, which environment, which files or repositories, which instructions, which permissions and what output. A code change needs repository access and development tools. A task tied to your organisation's own workflow might call for a **custom agent** with specialised instructions. Choose the agent for the work it has to do, not for its name.

## Selecting the model

Models differ in reasoning, speed, context handling, quality and cost. A little boilerplate doesn't need the brainpower of a multi-component architectural change.

> Don't bring a rocket to a bicycle race.

**Automatic** selection lets Copilot pick, which reduces decision fatigue. **Explicit** selection suits tasks with specific reasoning or performance needs. Model availability changes, so learn a repeatable process: understand the task → work out tools, environment and permissions → assess the reasoning needed → pick a model balancing quality, speed, context and usage → review and adjust. More in [chapter 11](11-choose-a-model.md).

| Question | Decides the… |
| --- | --- |
| What does Copilot need to do? What tools and permissions? | Agent |
| How complex is the reasoning? How much speed or depth? | Model |
| Does it need specialised, repeatable behaviour? | Consider a custom agent |

## Custom agents

A custom agent is a specialised Copilot with its own instructions and tools, defined as a Markdown file with YAML frontmatter in **`.github/agents/`** (for example `.github/agents/figures-checker.agent.md`).

```markdown
---
name: research-briefer
description: Researches a topic on the web and drafts a sourced brief. Read-only.
tools: ["read", "search", "web"]
---
You prepare short research briefs for business stakeholders.
- Use web search to find current, authoritative sources (GitHub Docs, Microsoft Learn first).
- Cite a URL for every claim. Mark anything you cannot source as "unverified".
- Never edit files, open pull requests or assign work.
```

Key facts from the configuration reference:

- `description` is required; `name`, `tools` and `model` are supported.
- **Omit `tools` and the agent gets every available tool.** An explicit list limits it. Leave out `edit` and the agent can't change files: least privilege for an agent.
- **Adding web search:** include the `web` tool (search and fetch) and say in the instructions when to use it and how to cite. The docs note `web` is **not currently applicable to Copilot in the cloud**, so web research agents run in clients such as VS Code or Copilot CLI.
- Organisations can share agents from their `.github` repository.

**Create one on GitHub:** open the repository's **Agents** tab → **Create a custom agent** → rename the file → fill in name, description and instructions → commit.

## Save an agent to a GitHub project

Agents are versioned files, so "saving an agent to a project" means making it part of the work your team tracks:

1. Commit the agent profile to the repository (or your organisation's `.github` repository) through a reviewed pull request, and add that pull request to the team's **Project**.
2. Track the agent's work as **project items**: create an issue for each task, add it to the project, then on the issue choose **Assign to Agent** (or **Assignees → Copilot**), pick the custom agent, add an optional prompt and select **Assign**.
3. The session, its pull request and the linked issue then move through the project's columns like any other work.

Assigning starts a session and uses AI credits, so only assign approved tasks.

## Guardrails for custom agents

- Restrict `tools` to the minimum. A checker reads and searches; an updater may also edit.
- Write boundaries in the instructions **and** enforce them with permissions, branch protection and required reviews ([chapter 12](12-least-privilege.md)).
- Copilot in the cloud can't push to the default branch; it works on its own branch and changes land only after a person reviews and merges.
- Use an **orchestrator** pattern: agents don't hand work to each other; a person moves work between them and each handoff is a human checkpoint.

## Review custom agent activities

- Open the session from the **Agents** tab, the agents panel or github.com/copilot. The **session log** shows reasoning and the tools used.
- Commits are authored by Copilot, co-authored by the person who started the task, and link back to the session log.
- On a pull request timeline, find "Copilot started work on behalf of…" and select **View session**. **View message info** shows model and AI credits per response.

## Try it (20 minutes)

1. In a practice repository, create `.github/agents/figures-checker.agent.md` with `tools: ["read", "search"]` and instructions to compare a summary file against a figures file and report mismatches only.
2. Create an issue "Check Q3 summary figures", add it to a project, and assign it to Copilot with the `figures-checker` agent.
3. **Expected result:** a session that reports findings without editing files. Verify in the session log that no edit tool ran.
4. **Clean-up:** close the issue and stop or archive the session.
