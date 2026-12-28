---
title: "Knowledge check: measuring value"
kicker: Chapter 31 · Knowledge check 4
lede: Seven questions on baselines, unverified claims, rates, cost per outcome, targeted fixes and honest reporting.
hero: seven-question-copilot-understanding-check-1
alt: "Quiz slide titled Check your understanding with seven questions on trial setup, unverified claims, acceptance rate, cost per accepted outcome, unsupported sentences, incorrect figures and next steps."
domain: [Human-in-the-loop tasks]
hue: 45
control: 85
objectives:
  - Review chapters 25 to 30
sources:
  - title: "Microsoft Learn: Prove agentic workflow value"
    url: https://learn.microsoft.com/en-us/training/modules/prove-agentic-workflow-value/
---

## Seven questions

<ol class="quiz">
<li><p>The team wants to start the trial on Monday. What must happen before the first request?</p>
<ul class="opts">
<li>A. Pick the most capable model</li>
<li data-correct>B. Record the baseline for ten similar summary requests and write the acceptance checklist in the workflow's issue</li>
<li>C. Announce the expected savings</li>
<li>D. Turn on automatic proposals</li>
</ul>
<p class="why">Answer B. No baseline, no bragging rights.</p></li>

<li><p>The run shows Success and the description says "all figures checked against the source file", but no record shows which figures. What do you do?</p>
<ul class="opts">
<li>A. Accept it: the run succeeded</li>
<li>B. Reject it outright</li>
<li data-correct>C. Mark the claim unverified and check the figures yourself against the version of the file you're reviewing</li>
<li>D. Ask the agent to say it again</li>
</ul>
<p class="why">Answer C. Not accept, not reject. Verify.</p></li>

<li><p>Ten requests took twelve attempts. A person accepted nine requests. What's the acceptance rate?</p>
<ul class="opts">
<li data-correct>A. 90%</li>
<li>B. 75%</li>
<li>C. 120%</li>
<li>D. 100%</li>
</ul>
<p class="why">Answer A. Rates are by request, not by attempt.</p></li>

<li><p>The batch cost $97, including two retries and one unaccepted request. Nine were accepted. What's the fair cost per accepted outcome?</p>
<ul class="opts">
<li>A. $97 ÷ 12 attempts ≈ $8.08</li>
<li data-correct>B. $97 ÷ 9 ≈ $10.78</li>
<li>C. $97 ÷ 10 = $9.70</li>
<li>D. Exclude the retries first</li>
</ul>
<p class="why">Answer B. Failed work and retries stay in the cost.</p></li>

<li><p>Three summaries kept an outlook sentence the figures don't support. What change addresses the cause?</p>
<ul class="opts">
<li data-correct>A. Add "Name a source for every claim or mark it unsupported", then check similar requests with the same checklist</li>
<li>B. Switch to a bigger model and change the checklist</li>
<li>C. Turn off the accuracy check</li>
<li>D. Add five new rules at once</li>
</ul>
<p class="why">Answer A. One change, one measurement.</p></li>

<li><p>Nine of ten summaries match their sources. One has a figure that doesn't match its source row. How do you report it?</p>
<ul class="opts">
<li>A. Report 90% accuracy and move on</li>
<li>B. Fix it quietly</li>
<li data-correct>C. Report the incorrect figure as its own finding, and count that summary as partial</li>
<li>D. Exclude it from the trial</li>
</ul>
<p class="why">Answer C. Averages must never hide a wrong number.</p></li>

<li><p>The trial cut human effort, cost and median time to acceptance, but accepted 9 of 10 instead of 10 of 10. What next?</p>
<ul class="opts">
<li>A. Roll it out everywhere</li>
<li data-correct>B. Revise or continue the limited trial while investigating the unaccepted request, checking final-output quality and confirming the agreed limits</li>
<li>C. Cancel the workflow</li>
<li>D. Raise the budget</li>
</ul>
<p class="why">Answer B. Not a victory lap, not a funeral. An investigation.</p></li>
</ol>

## Revisit

Q1: [chapter 26](26-baseline-and-targets.md) · Q2: [chapter 27](27-inspect-run-evidence.md) · Q3 and Q6: [chapter 28](28-quality-scorecard.md) · Q4 and Q7: [chapter 29](29-cost-per-outcome.md) · Q5: [chapter 30](30-improve-systematically.md).
