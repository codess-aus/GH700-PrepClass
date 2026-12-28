---
title: Context, chat and reliable prompts
kicker: Chapter 5 · Copilot productivity
lede: The right context, not the most context. Attach it with @ mentions, act with slash commands, and write prompts that produce dependable output.
hero: filtering-context-for-focused-copilot-sessions
alt: "Slide titled Manage session context: a funnel filters repositories, files, issues, Projects, documentation and instructions into a focused session, keeping context relevant, current and authoritative, with a pre-flight checklist."
domain: [Enhance productivity by using GitHub Copilot]
hue: 175
control: 60
objectives:
  - Use @ mentions to attach content including tools, files, and issues
  - Use slash commands, including /explain, /fix, /tests, /doc, /clear, /delete, and /chronicle
  - Define information to be included in the response, such as sentiment, coherence, and creativity
  - Define the data to be acted on and input variables
  - Specify structure of the response, such as table format or maximum length
sources:
  - title: "GitHub Docs: Copilot Chat cheat sheet"
    url: https://docs.github.com/en/copilot/reference/chat-cheat-sheet
  - title: "GitHub Docs: Prompt engineering for GitHub Copilot"
    url: https://docs.github.com/en/copilot/concepts/prompting-and-context/prompt-engineering
  - title: "GitHub Docs: Copilot CLI /chronicle"
    url: https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/chronicle
  - title: "GitHub Docs: Copilot on GitHub.com (session context)"
    url: https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github
---

## The big idea

Context is the fuel in the tank. Too little gives incomplete or wrong results. Too much irrelevant, conflicting or outdated material and Copilot can't tell what matters.

> Aim for the right context, not the most context.

Updating one API endpoint? The issue, the implementation files, the tests and the API docs help. Unrelated issues, obsolete docs and files from another subsystem are noise. If an issue describes an older API version and the code uses a newer one, Copilot has to guess. Clarify instead.

**Instructions say how the work should be done. Task context says what work needs doing.** Put standing rules in repository custom instructions (`.github/copilot-instructions.md`) and the one-off task in the issue or prompt.

## Attach context with @ mentions

On GitHub.com you can attach context with the repository selector, the **+** menu or **@ mentions**: files, folders, issues, pull requests, discussions, repositories and tools. In IDEs, `@` can also select a **chat participant** (a domain expert), and VS Code uses `#` references for files and tools.

Mentions **don't** bypass access controls or authorise changes. Give Copilot what it needs, and nothing it doesn't: no credentials, secrets or private data the task doesn't need.

## Slash commands

Commands vary by client, so the exam expects you to know what each does:

| Command | What it does | Where (per the cheat sheet) |
| --- | --- | --- |
| `/explain` | Explain the selected code or concept | IDEs (VS Code, Visual Studio, JetBrains) |
| `/fix` | Propose a fix for problems in the selected code | IDEs |
| `/tests` | Generate unit tests for the selected code | IDEs |
| `/doc` | Add documentation comments | Visual Studio and other IDEs |
| `/clear` | Start fresh: clear the current conversation | GitHub.com and IDEs |
| `/delete` | Delete a conversation | GitHub.com |
| `/new`, `/rename` | Start a new conversation; rename one | GitHub.com |
| `/chronicle` | Analyse your session history: stand-up summaries, tips, search and instruction-improvement suggestions | Copilot CLI |

## Write prompts that produce reliable output

GitHub's prompt engineering guidance: start with the **overall goal**, then the **specific requirements**; give **examples**; break complex work into **smaller tasks**; avoid ambiguity; supply relevant context; iterate; and review the result independently.

A reliable business prompt names five things:

| Element | Example wording |
| --- | --- |
| **Goal and audience** | "Draft a status update for the operations leadership team." |
| **Data to act on (inputs and variables)** | "Use only `reports/q3-summary.md` and `data/q3-figures.csv`. Period: `{{start_date}}` to `{{end_date}}`." |
| **Qualities of the response** | "Tone: neutral and factual (sentiment). Keep one clear argument from start to finish (coherence). Creativity: low; don't speculate beyond the figures." |
| **Structure** | "Return a table with columns Region, Q2, Q3, Change. Maximum 150 words after the table. Return JSON if asked." |
| **Stopping condition and evidence** | "Cite the source row for every figure. If a figure is missing, write 'Needs confirmation'. Stop after one draft." |

Vague: "Fix the summary and improve anything else you find." Focused: update one named file so every figure matches the named data file, change only that file, cite source rows, and stop at the agreed attempt limit. A precise prompt is longer, but it is the cheapest feature in Copilot because it cuts exploration and corrections.

## A session is a conversation

For complex work, build context step by step: issue and acceptance criteria → repository and files → analyse the current implementation → clarify assumptions → add documentation → review the approach. Start a **new chat** when you switch to unrelated work or finish a phase, and carry forward only checked decisions, sources, limits and open questions. (Long chats resend their history every turn: [chapter 8](08-tokens-and-credits.md).)

## Pre-flight checklist

Goal · Requirements · Files · Issues · Documentation · Instructions · Constraints · Validation. If you can answer all eight, the session is well scoped.

## Try it (10 minutes)

1. In Copilot Chat on GitHub.com, @ mention one issue and one file.
2. Use the five-element prompt above, adapted to your repository, and ask for a table with a maximum length.
3. Run `/clear` and send the vague version. Compare the two answers for accuracy and format.
4. **Expected result:** the structured prompt returns the table you specified with cited sources; the vague prompt wanders.
