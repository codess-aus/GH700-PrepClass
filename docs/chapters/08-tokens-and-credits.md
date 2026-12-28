---
title: Tokens and AI credits
kicker: Chapter 8 · Cost and governance
lede: Tokens are the meter, credits are the bill, and the biggest lever is you. Learn how a request becomes a charge.
hero: understand-the-copilot-cost-model
alt: "Slide titled Understand the Copilot cost model: input tokens, cached tokens and output tokens multiplied by model rates become AI credits, plus compute, with illustrative token costs for a small request of 0.4 credits and a larger request of 4 credits."
domain: [Use GitHub platform features]
hue: 350
energy: 1.6
control: 40
objectives:
  - Evaluate token usage
sources:
  - title: "GitHub Changelog (2026-06-01): Updates to GitHub Copilot billing and plans"
    url: https://github.blog/changelog/2026-06-01-updates-to-github-copilot-billing-and-plans/
  - title: "GitHub Docs: GitHub Copilot billing and usage"
    url: https://docs.github.com/en/copilot/concepts/billing-and-usage
  - title: "Microsoft Learn: Control Copilot costs, model choice and governance"
    url: https://learn.microsoft.com/en-us/training/modules/control-copilot-costs-model-choice-governance/
---

## The big idea

Before you start AI-assisted work, estimate its cost in **AI credits** and **compute**. Every Copilot interaction sends information to a model and gets a response back, and models differ in capability, speed and price. GitHub calculates AI credits the same way across Copilot clients: you pay the selected model's rates for the tokens Copilot processes.

> Tokens are the meter, credits are the bill, and the biggest lever is you.

## Three kinds of token

A **token** is a small piece of text a model reads or writes: a word, part of a word, a symbol or a space.

| Token type | What it includes | Typical price |
| --- | --- | --- |
| **Input** | Your message, attached files, conversation history, tool results | The model's base price |
| **Cached input** | Input the model already processed and can reuse | Usually about a tenth of the input price |
| **Output** | The text, code and tests the model writes | Usually several times the input price |

Context adds input tokens beyond what you type: instructions, attachments, earlier messages, repository instructions, tool descriptions and tool results.

## The taxi meter

With every new message, Copilot sends the earlier messages again. The longer the chat, the more each new message costs, even a short "Check it again."

> Long chats are like long taxi rides. The meter keeps running.

Try the [conversation cost simulator on the home page](../index.md#act-8): add turns and watch resent history overtake everything else.

## From tokens to credits

On usage-based billing (active since **1 June 2026**), Copilot measures AI usage in **GitHub AI Credits**. **One AI credit = US$0.01.** GitHub multiplies each token count by the model's price for that token type, adds them up in dollars, converts to credits and deducts them from your allowance. A credit measures cost, not number of prompts.

**Worked example** (illustrative model: $2 per million input tokens, $10 per million output tokens):

| Request | Input | Output | Cost | Credits |
| --- | --- | --- | --- | --- |
| "Summarise this short policy in two sentences" | 1,000 | 200 | $0.002 + $0.002 = $0.004 | **0.4** |
| "Review these service requests, find policy exceptions, draft follow-ups and check the results" | 10,000 | 2,000 | $0.02 + $0.02 = $0.04 | **4** |

Ten times the tokens, ten times the cost. These prices exclude caching and cache-write fees. Check the **Models and pricing** page for current rates.

You may still hear **premium requests**. Before 1 June 2026 Copilot billed premium request units with model multipliers; AI credits replaced that, though older screens and some annual Pro and Pro+ plans still show the old terms.

## The dials that change cost per request

- **Model**: price per token, plus quality and speed.
- **Auto** (Efficiency, Balance, Intelligence): you pay the selected model's rates, sometimes discounted on paid plans. The tier affects which model is used but doesn't cap cost.
- **Copilot Fusion** (Standard, High, Max): you pay each model's rate for every model it uses, so High and Max can cost more.
- **Reasoning effort and context window**: more effort or a long-context tier can mean more tokens.
- **Attached context**: changes how much input is sent.
- **Mode and tool permissions**: Autopilot can run many steps. **Always ask** requires approval for tools; **Assisted** approves what a model judges safe (experimental); **Allow all** runs without asking.
- **Code review triggers and effort**: automatic reviews start extra paid reviews.

## Exam traps

- A short message in a long chat can be expensive because of the history.
- An AI credit is a unit of **cost**, not of requests.
- Changing model, effort or context window mid-session resets cached context, so the next request pays full input price.

## Try it (5 minutes)

On GitHub.com, select the Copilot icon, open the model picker and hover over two models. Note the input, cached input and output prices in AI credits and the maximum context. Calculate what a 20,000-input / 3,000-output request costs on each.
