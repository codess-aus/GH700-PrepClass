---
title: Choose the working surface
kicker: Chapter 2 · Copilot productivity
lede: GitHub.com, the GitHub Copilot app or Copilot CLI? Choose the surface the work needs, then manage the session it creates.
hero: choose-the-working-surface
alt: "Slide titled Choose the working surface comparing GitHub.com, the GitHub Copilot app and Copilot CLI, with four deciding questions: context, persistence, output and intervention."
domain: [Enhance productivity by using GitHub Copilot]
hue: 168
control: 65
objectives:
  - Manage sessions, including starting, resuming, renaming, pinning, and archiving
  - Utilize the GitHub platform for collaboration
sources:
  - title: "GitHub Docs: GitHub Copilot on GitHub.com and GitHub Mobile"
    url: https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github
  - title: "GitHub Docs: Managing agent sessions"
    url: https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/manage-and-track-agents
  - title: "GitHub Docs: Copilot Chat cheat sheet"
    url: https://docs.github.com/en/copilot/reference/chat-cheat-sheet
  - title: "GitHub Docs: Copilot CLI session data and /chronicle"
    url: https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/chronicle
---

## The big idea

Copilot shows up on three surfaces. Choosing one isn't about which interface you like. It's about the work: what type it is, where its context lives, how long it must persist and how much automation you want.

> Don't choose the surface you like. Choose the surface the work needs.

## Meet the three surfaces

| Surface | Think of it as | Pick it when |
| --- | --- | --- |
| **GitHub.com** | Home base for repositories, issues, pull requests and Projects | The work already lives in GitHub and results must be visible to other contributors |
| **GitHub Copilot app** | Mission control for agent sessions | The task needs several steps and iterations and you want to watch progress and review results |
| **Copilot CLI** | Copilot in your terminal | You live in the command line, or the task needs local files, commands and development tools |

## The four deciding questions

1. **Context**: where does it live? Issues and Projects point to GitHub.com. A heavy local environment points to the CLI.
2. **Persistence**: do you need a lasting session, collaboration, or durable artifacts such as issues and pull requests?
3. **Output**: code changes, a pull request, documentation? Those like staying connected to GitHub.
4. **Intervention**: frequent check-ins, or delegate and let the agent work through the steps?

Example: a task that starts as an issue and should end as a pull request suits a cloud agent experience. A task needing your local environment suits the CLI. Managing and monitoring many agent sessions suits the Copilot app.

## Client, session, environment

GitHub Docs separates three ideas that exam questions like to blur:

- **Client (surface)**: where you interact: GitHub.com, GitHub Mobile, the Copilot app, an IDE or Copilot CLI.
- **Session**: the conversation and activity for a piece of agentic work, including your prompts and Copilot's responses.
- **Environment**: where the agent executes: a **cloud sandbox**, a **GitHub Actions** runner, or a **Remote** custom environment.

Sessions in a cloud sandbox can be shared and **resumed across clients**: start in the Copilot app, steer from GitHub Mobile, review on GitHub.com, and finish in Copilot CLI. GitHub Actions-based sessions are only available on the GitHub website.

## Managing sessions

| Action | How (verified in current docs) |
| --- | --- |
| **Start** | From github.com/copilot, the Copilot panel on a file, issue or pull request, your dashboard, or a repository's **Agents** tab. In the CLI, run `copilot`. |
| **Resume** | GitHub.com lists recent sessions under "Pick up where you left off" (**View all** for every session). In Copilot CLI, use `/resume` or the **Sessions** tab. The Copilot app lists sessions in its sidebar. |
| **Rename** | `/rename` in Copilot Chat on GitHub.com and in Copilot CLI. |
| **Steer** | Type a follow-up in the prompt box below the session log. Copilot applies it after its current tool call. Each steering message uses AI credits. |
| **Stop** | **Stop session** in the session log viewer. This ends the run and keeps commits already pushed. |
| **Archive** | Open a stopped session, choose the **More actions** menu, then archive it to remove it from your list. Cloud agent sessions can be archived, not deleted. |
| **Delete a chat** | `/delete` deletes a conversation in Copilot Chat on GitHub.com. |
| **Pin** | Some clients let you pin important conversations so they stay at the top of the list. Menu names vary by client and we could not verify the current GitHub.com control on the verification date, so check your client before relying on it. |

<div class="callout" markdown>
<p><strong>Copilot CLI tip.</strong> <code>/chronicle</code> analyses your CLI session history. It can produce stand-up style summaries, tips, search and suggestions for improving your instructions.</p>
</div>

## Exam traps

- A "terminal-first" scenario almost always points to **Copilot CLI**.
- Picking a surface is decision number one. Next you choose the **mode** ([chapter 3](03-control-and-autonomy.md)), then the **agent and model** ([chapter 4](04-agents-and-models.md)).
- Without write access to a repository, your Copilot session there is read-only.

## Try it (10 minutes)

1. Open github.com/copilot and start a session with one repository attached.
2. Ask: "Summarise the open issues labelled `documentation` and list which have no assignee."
3. Use `/rename` to give the session a meaningful name, for example `docs-triage-2026-12`.
4. Find the session again in your session list. If you have Copilot CLI, run `/resume` and look for it there.
5. **Expected result:** one named session you can find from more than one place.
6. **Clean-up:** stop and archive the session if it started agent work you don't need.
