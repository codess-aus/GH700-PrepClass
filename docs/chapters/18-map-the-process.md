---
title: Map the business process
kicker: Chapter 18 · Agentic workflow design
lede: Let the machine count, let the agent interpret, let the human decide. Decompose a use case into a seven-stage map with exception paths.
hero: seven-stage-workflow-and-exception-paths
alt: "Slide titled Map the business process: seven stages (Start, Retrieve, Measure, Analyse, Validate, Deliver, Use) with exception paths for missing facts, unavailable sources and conflicting references, and handoffs."
domain: [Design and implement agentic workflows and automations]
hue: 180
control: 70
objectives:
  - Decompose use cases into processes and tasks
sources:
  - title: "Microsoft Learn: Design business processes for agentic workflows"
    url: https://learn.microsoft.com/en-us/training/modules/design-business-processes-agentic-workflows/
  - title: "GitHub Docs: Events that trigger workflows"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows
---

## A recipe card for the agent

A **process map** describes how work moves from a starting event to a result. A table or numbered list is enough. Start by watching how a person does the task today: "prepare a report" hides selecting records, reading discussion, calculating measures, interpreting themes, checking claims and delivering the result.

## Trigger, inputs and context

- **Trigger:** what starts it. GitHub Actions supports repository events, schedules and manual starts. Opening an issue, editing it and commenting are **different events**; switching them all on creates repeated work.
- **Inputs:** the records being processed (issue descriptions, selected comments).
- **Context:** the instructions to interpret them (reporting requirements, approved categories).
- **Scope:** "recent issue activity" differs from "all unresolved issues".

## Steps, transformations and decisions

A **transformation** turns information into something more useful (grouping descriptions into themes). Counting and date selection can usually use **fixed operations** rather than model judgement. A **decision** picks the next path ("are all mandatory sources available?").

## The seven-stage map (illustrative, based on GitHub's reporting use case)

| Stage | Work | Decision or exception | Done by |
| --- | --- | --- | --- |
| **Start** | Establish repository and period | Is the scope authorised? | Configured workflow; owner approves scope |
| **Retrieve** | Obtain the selected issues | Mandatory source unavailable → stop and report the gap | Tools |
| **Measure** | Calculate agreed counts | Same date and inclusion rules every time | Repeatable operations |
| **Analyse** | Turn descriptions into themes and open questions | Mark unsupported or conflicting information | Agent |
| **Validate** | Compare the draft with reporting criteria | Correct bounded problems or route failures | Checks and a reviewer |
| **Deliver** | Create the report in the approved destination | Confirm delivery; don't blindly duplicate a failed attempt | Tool (safe output) |
| **Use** | Consider recommendations in planning | Accept, reject or ask for more | Responsible people |

> Let the machine count, let the agent interpret, let the human decide.

This is a **business map**, not a list of technical jobs. An implementer translates it into Actions jobs and steps on a runner.

## Tools, outputs and human boundaries

- Name the **operation**, not the product: "read issues from the selected repository" beats "use GitHub".
- Define the **output as a deliverable**: contents, recipient, destination and evidence. "Summary completed" isn't enough.
- Mark the boundary between **preparing information** and **making commitments**. Include human review as a step with a named role.

## Exception paths belong in the design

| Route | Response | Keep |
| --- | --- | --- |
| Details present | Do the defined analysis | Source links and scope |
| Requester omitted a fact | Send an authorised clarification | The pending question |
| Can't read a mandatory source | Record an operational failure | The affected work |
| Approved references conflict | Refer to the responsible owner | Both references |

Trace one **real** item through the map. If a description reports a confusing instruction but doesn't link the page, the first useful result is a missing-information finding, not an edit. Decide who sends the question, whether sending is authorised, and how the answer re-enters the process.

## Make handoffs visible

For each handoff between agent, tool and person, say **what's passed, who receives it and how they know to act**. A report stored but never brought to the reviewer's attention doesn't support the process. An escalation to an unmonitored destination isn't human involvement. Walk the map through with the people who do the work before translating it into configuration.

## Try it (20 minutes)

Pick one recurring task. Write its seven-stage table, then add the four exception routes. Mark each step as fixed operation, agent or human.
