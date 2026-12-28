---
title: Balancing control and autonomy
kicker: Chapter 3 · Human in the loop
lede: Interactive, Plan or Autopilot? Choose appropriate autonomy, and know how to rewind when a step goes wrong.
hero: balancing-control-and-autonomy
alt: "Slide titled Choose the right session mode showing Interactive, Plan and Autopilot along a scale from more human control to more autonomy, with six questions: clarity, complexity, risk, reversibility, permissions and cost of a wrong decision."
domain: [Human-in-the-loop tasks, Enhance productivity by using GitHub Copilot]
hue: 200
control: 50
objectives:
  - Choose how the agent will perform work, including interactive, plan, and autopilot modes
  - Revert changes by using checkpoints
sources:
  - title: "GitHub Docs: Use autopilot mode in Copilot CLI"
    url: https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/use-autopilot-mode
  - title: "GitHub Docs: Copilot CLI session data, /rewind and /chronicle"
    url: https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/chronicle
  - title: "Visual Studio Code docs: Chat checkpoints"
    url: https://code.visualstudio.com/docs/copilot/chat/chat-checkpoints
---

## The big idea

Copilot sessions come with different levels of human involvement. The goal is not maximum autonomy. The goal is **appropriate** autonomy, like handing someone your car keys for a quick errand versus a cross-country road trip.

> Autopilot still needs a pilot.

## The three modes

| Mode | What happens | Use it when | Example |
| --- | --- | --- | --- |
| **Interactive** | You stay closely involved, answer questions, review proposed actions and steer | The task is ambiguous, requirements may change, the code is sensitive or unfamiliar, or a wrong move is costly | Changing authentication when requirements aren't nailed down |
| **Plan** | Copilot explores and builds an approach before changing anything | The work is complex but defined enough to plan; you want to see scope, files, dependencies and hidden assumptions first | Migrating from one authentication library to another |
| **Autopilot** | Copilot keeps working without asking you to approve every step | Well-defined, repeatable, lower-risk work that is easy to review or reverse | Updating tests or a clear refactor with solid acceptance criteria |

In Copilot CLI, press <kbd>Shift</kbd>+<kbd>Tab</kbd> to cycle modes, including Plan and Autopilot. Autopilot continuation and **tool permissions** are separate controls: choosing autopilot does not, by itself, decide which tools run without asking.

## Six questions before you delegate

1. **Clarity**: ambiguous means more human involvement.
2. **Complexity**: complex work benefits from a plan.
3. **Risk of failure**: bigger impact, more oversight.
4. **Reversibility**: easy to undo leaves more room for autonomy.
5. **Permissions**: more autonomy must never mean unnecessary access.
6. **Cost of a wrong decision**: a formatting slip is not a broken production configuration.

Cheat sheet: ambiguous, sensitive or high-risk → **Interactive**. Complex and needs a clear approach → **Plan**. Well-defined, repeatable, lower-risk → **Autopilot**. A single task can hop between modes: plan first, go interactive for a tricky decision, then autopilot the clear steps.

## Revert changes with checkpoints

Higher autonomy means you need a fast way back.

- **VS Code chat checkpoints** capture the state of your workspace as chat requests make edits, so you can restore an earlier checkpoint and discard the changes made after it.
- **Copilot CLI** offers `/rewind` (alias `/undo`). You can rewind the conversation only, or the conversation plus eligible file changes.
- **Git is still your safety net.** Checkpoints are local session tools; commits, branches and pull requests are the durable record. For merged work, GitHub's **Revert** button creates a new pull request that reverses a merged one ([chapter 23](23-version-and-recover.md)).

<div class="callout callout--risk" markdown>
<p><strong>Exam trap.</strong> Higher autonomy doesn't remove human responsibility. Copilot can make wrong assumptions, misread requirements or introduce bugs. Set requirements and boundaries up front, then check results against your acceptance criteria.</p>
</div>

## Try it (15 minutes, Copilot CLI or VS Code)

1. In a practice repository, ask Copilot in **Plan** mode: "Plan how to add a `CONTRIBUTING.md` that explains our branch naming." Review the plan before approving.
2. Let it implement, then ask for a deliberate extra change: "Also add a section on release notes."
3. Use a checkpoint (VS Code) or `/rewind` (CLI) to return to the state before the extra change.
4. **Expected result:** the file contains the approved content only.
5. **Troubleshooting:** if rewind isn't offered for files, the change may not be eligible. Use `git restore` or discard the change in source control.
