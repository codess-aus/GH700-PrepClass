---
title: "Knowledge check: designing automations"
kicker: Chapter 24 · Knowledge check 3
lede: Six questions on process readiness, inputs and transformations, approvals, monitoring, failures and regressions.
hero: check-your-understanding-six-question-automation-quiz
alt: "Quiz slide titled Check your understanding with six automation questions on priority criteria, seven-day reports, pull request review controls, monitoring, unavailable sources and regressions."
domain: [Design and implement agentic workflows and automations, Human-in-the-loop tasks]
hue: 180
control: 70
objectives:
  - Review chapters 16 to 23
sources:
  - title: "Microsoft Learn: Design business processes for agentic workflows"
    url: https://learn.microsoft.com/en-us/training/modules/design-business-processes-agentic-workflows/
---

## Six questions

<ol class="quiz">
<li><p>The team gets lots of requests but disagrees about what makes one urgent. What happens before automating priority decisions?</p>
<ul class="opts">
<li data-correct>A. Keep priority decisions human-led while agreeing criteria and exception ownership</li>
<li>B. Let a stronger model decide urgency</li>
<li>C. Automate it and fix disagreements later</li>
<li>D. Label everything as urgent</li>
</ul>
<p class="why">Answer A. A stronger model can't invent a business policy that doesn't exist.</p></li>

<li><p>A report covers the past seven days, and the agent groups descriptions into recurring themes. Which statement is right?</p>
<ul class="opts">
<li>A. The seven days are the input and themes are the context</li>
<li>B. Grouping is a fixed operation, so no agent is needed</li>
<li data-correct>C. Issue records are inputs, grouping is a transformation, and the date range constrains selection</li>
<li>D. The themes are the trigger</li>
</ul>
<p class="why">Answer C.</p></li>

<li><p>A workflow may propose documentation edits, but an authorised reviewer must accept them before merging. Which design best supports that?</p>
<ul class="opts">
<li>A. Tell the agent in the prompt to wait for approval</li>
<li data-correct>B. Have it propose a pull request and configure the applicable review controls before merging</li>
<li>C. Let it merge, then review afterwards</li>
<li>D. Give the workflow write access to the default branch</li>
</ul>
<p class="why">Answer B. Creating a pull request is not the same as approval; the review control enforces it.</p></li>

<li><p>The team wants to find requests with no intake response after an agreed period, without sending the same alert every run. Which pattern?</p>
<ul class="opts">
<li>A. Reporting</li>
<li>B. Classification</li>
<li>C. Triage</li>
<li data-correct>D. Monitoring, with a defined condition, clearing rule and repeat-alert handling</li>
</ul>
<p class="why">Answer D.</p></li>

<li><p>A mandatory issue source can't be retrieved during report generation. What should the specification require?</p>
<ul class="opts">
<li data-correct>A. Record the failure, notify the owner, and don't claim complete coverage</li>
<li>B. Publish the report with whatever data is available</li>
<li>C. Report zero activity</li>
<li>D. Retry forever until it works</li>
</ul>
<p class="why">Answer A. An empty period and a failed retrieval are not the same thing.</p></li>

<li><p>A report update is technically successful, but the report no longer includes required limitations. Best response?</p>
<ul class="opts">
<li>A. Accept it because the run succeeded</li>
<li data-correct>B. Treat it as a regression, review the change, and restore or correct the accepted behaviour</li>
<li>C. Delete the limitations requirement</li>
<li>D. Switch models</li>
</ul>
<p class="why">Answer B. A green tick on the run isn't a green light for the content.</p></li>
</ol>

## Revisit

Q1: [chapter 17](17-right-automation-problem.md) · Q2: [chapter 18](18-map-the-process.md) · Q3: [chapter 19](19-decision-rights.md) · Q4: [chapter 20](20-workflow-patterns.md) · Q5: [chapter 22](22-workflow-specification.md) · Q6: [chapter 23](23-version-and-recover.md).
