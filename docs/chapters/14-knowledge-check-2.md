---
title: "Knowledge check: cost, models and evidence"
kicker: Chapter 14 · Knowledge check 2
lede: Seven questions on tokens, usage reports, model settings, guidance versus enforcement and evidence-based review.
hero: seven-question-copilot-understanding-check
alt: "Quiz slide titled Check your understanding with seven questions on token usage, weekly credit growth, model settings, prompt instructions, edited figures, attachments and confident explanations."
domain: [Use GitHub platform features, Human-in-the-loop tasks]
hue: 30
control: 60
objectives:
  - Review chapters 8 to 13
sources:
  - title: "Microsoft Learn: Control Copilot costs, model choice and governance"
    url: https://learn.microsoft.com/en-us/training/modules/control-copilot-costs-model-choice-governance/
---

## Seven questions

<ol class="quiz">
<li><p>After a long chat about a report with the figures file and two drafts attached, the owner types "Check it again." Why might that short request use many tokens?</p>
<ul class="opts">
<li>A. Short requests are billed at a minimum of one credit</li>
<li data-correct>B. The input includes the earlier conversation, attached files and tool results, not only the new message</li>
<li>C. Output tokens are always larger than input tokens</li>
<li>D. Copilot switches to the most expensive model for follow-ups</li>
</ul>
<p class="why">Answer B. Short message, long meter. Copilot resends the history every time.</p></li>

<li><p>Two weeks of credits: issue summaries 80 → 90, draft comparisons 120 → 130, report updates 100 → 260. Total 300 → 480. What do you investigate first?</p>
<ul class="opts">
<li data-correct>A. Report updates: check the number of tasks, the model, the context and the retries</li>
<li>B. Issue summaries, because they are the most frequent</li>
<li>C. Lower the budget immediately</li>
<li>D. Switch everything to the cheapest model</li>
</ul>
<p class="why">Answer A. Report updates explain 160 of the 180-credit increase. Find the biggest mover first.</p></li>

<li><p>You need to update a summary using an approved figures file. How do you choose model settings?</p>
<ul class="opts">
<li>A. Start with the most powerful reasoning model at maximum effort</li>
<li>B. Use the cheapest model and never change it</li>
<li data-correct>C. Start with Auto on Balance or Copilot Fusion on Standard, check the result, and increase capability only if the task still falls short</li>
<li>D. Change model after every message to compare</li>
</ul>
<p class="why">Answer C. Earn the bigger brain.</p></li>

<li><p>You put "Never change the approved figures" in the prompt. How do you treat that?</p>
<ul class="opts">
<li>A. As an enforced permission</li>
<li data-correct>B. As guidance: you still verify which files changed before accepting</li>
<li>C. As a replacement for required reviews</li>
<li>D. As approval to merge</li>
</ul>
<p class="why">Answer B. Instructions are a request, permissions are a lock.</p></li>

<li><p>The agent says every figure matches, but the changed files show it edited the Total row in the approved figures file. What do you do?</p>
<ul class="opts">
<li>A. Approve, because the figures now match</li>
<li>B. Merge and fix the figures file later</li>
<li data-correct>C. Request changes: restore the figures file and correct the summary instead</li>
<li>D. Close the pull request without comment</li>
</ul>
<p class="why">Answer C. If the answer key got edited, the test is rigged.</p></li>

<li><p>To check a summary against its source figures, what do you attach?</p>
<ul class="opts">
<li data-correct>A. The summary and the figures file only</li>
<li>B. The whole client folder for context</li>
<li>C. Every earlier draft</li>
<li>D. The client contract</li>
</ul>
<p class="why">Answer A. Less context, less risk, less cost.</p></li>

<li><p>A more capable model gives a confident explanation for a changed figure but doesn't identify the source row. What should the reviewer do?</p>
<ul class="opts">
<li>A. Accept it, because the model is more capable</li>
<li>B. Switch to an even bigger model</li>
<li data-correct>C. Require the source row, verify the figure, and record uncertainty if the source is incomplete</li>
<li>D. Delete the figure</li>
</ul>
<p class="why">Answer C. Confidence is not evidence. Show me the source row.</p></li>
</ol>

## Revisit

Q1: [chapter 8](08-tokens-and-credits.md) · Q2: [chapter 10](10-read-and-manage-usage.md) · Q3: [chapter 11](11-choose-a-model.md) · Q4 and Q6: [chapter 12](12-least-privilege.md) · Q5 and Q7: [chapter 13](13-compare-evidence.md).
