# Teaching transcript: Enhancing Operational Efficiency with Agentic AI (GH-700 Exam Prep)

## Slide 1

Hello, hello, and welcome!
Today is all about enhancing operational efficiency with agentic AI, and it's your GH-700 exam prep.
Here's the big idea for this course.
You are going to learn how to use GitHub and GitHub Copilot to boost your productivity, manage your work, and design agentic workflows and automations you can actually trust.
We'll also cover governance, responsible AI, and human oversight.
Because agents that go fast but go rogue are not a productivity win. They're a plot twist.
And here's the best news.
You do not need deep software development experience to do any of this.
So who is this for?
If you're a product manager, program manager, technical project manager, or business analyst, you're in the right room.
The same goes for any other business professional who wants AI to take work off their plate.
My soundbite for today: Let the agent do the legwork, and let humans keep the steering wheel.
Let's get into it!

## Slide 2

Let's start with a question that sounds boring but saves you hours: where should the work happen?
GitHub Copilot isn't just one place. It shows up on three surfaces: GitHub.com, the GitHub Copilot app, and Copilot CLI.
Here's the catch. Choosing a surface isn't about which interface you like best.
It's about the work. What type is it, where does the context live, how long does it need to stick around, and how much automation do you want?
Soundbite number one: don't choose the surface you like. Choose the surface the work needs.
Let's meet the three.
First, GitHub.com. This is home base for your repositories, issues, pull requests, and Projects.
Copilot there can use all that GitHub context to move you from a request to something actionable.
Pick it when the work already lives in GitHub, the context is already there, and you want results that other contributors can see and share.
Second, the GitHub Copilot app. Think of it as mission control for agent sessions.
You can start a session, give the agent context, watch its progress, and review what comes back.
Pick it when the task needs more than one question or one suggestion. Multiple steps, multiple iterations, and you want to keep an eye on things.
Third, Copilot CLI. This brings Copilot into the command line.
It's great when you live in the terminal, or when the task needs your local files, commands, and development tools.
So how do you choose? Four questions.
One: where does the context live? GitHub issues and Projects point to GitHub. A heavy local environment points to the CLI.
Two: where does the work need to persist? Do you need a lasting agent session, collaboration, or durable artifacts like issues and pull requests?
Three: what output do you need? Code changes, a pull request, documentation? Those like staying connected to GitHub.
Four: how much intervention do you want? Some tasks need frequent check-ins. Others you can delegate and let the agent work through the steps.
A quick example. A task that starts with a GitHub issue and should end as a pull request suits a cloud-based agent experience. A task that needs your local environment suits the CLI. Managing and monitoring agent sessions? That's the Copilot app.
And don't worry about memorising a lookup table. Just remember the four questions: context, persistence, output, intervention.
Picking the surface is only decision number one.
Next up: how much autonomy should Copilot have once it gets going?

## Slide 3

We've picked where the work happens. Now for decision number two: how should Copilot work with you?
Copilot sessions come with different levels of human involvement. You can work interactively, ask for a plan first, or let it run with more autonomy.
And here's the line to remember: the goal is not maximum autonomy. The goal is appropriate autonomy.
Think of it like handing someone your car keys. You'd give a quick errand a different level of trust than a cross-country road trip.
So what decides the level? It's more than the size of the task.
How clearly is the work defined? How risky is it? How reversible are the changes? What permissions are involved? And what happens if the agent gets it wrong?
Let's walk through the three modes.
Interactive mode. You stay closely involved the whole way. You answer questions, review proposed actions, and steer.
Use it when the task is ambiguous, requirements may change, the code is sensitive or unfamiliar, or a wrong move would be costly.
Example: changing authentication when the requirements aren't fully nailed down. You clarify as Copilot explores and proposes changes.
Plan mode. Here Copilot explores first and builds an approach before touching anything.
A plan helps you break a big request into steps, spot the relevant files and dependencies, surface hidden assumptions, and agree on the approach before any change happens.
Example: migrating an app from one authentication library to another. Configuration, dependencies, code, tests, the lot. Reviewing the plan shows you the scope.
Plan mode shines when the work is complex but well enough defined for Copilot to build a structured approach.
Autopilot. Copilot keeps working through the task without asking you to approve every step.
Perfect for well-defined, repeatable, lower-risk work where changes are easy to review or reverse. Straightforward code changes, updating tests, or a clear refactoring with solid acceptance criteria.
More autonomy saves time, but it means you have to think harder before you delegate.
Here are six questions to ask before you start.
How clear is the task? Ambiguous means more human involvement.
How complex is it? Complex work benefits from a plan.
What's the risk of failure? The bigger the impact, the more oversight.
How reversible are the changes? Easy to undo means more room for autonomy.
What permissions does it need? More autonomy should never mean unnecessary access.
And what's the cost of a wrong decision? A formatting slip is not the same as a broken production configuration.
The cheat sheet: ambiguous, sensitive, or high-risk? Interactive. Complex and needs a clear approach? Plan. Well-defined, repeatable, lower-risk? Autopilot.
These are guidelines, not rules. A single task can hop between modes. Plan first, go interactive for a tricky decision, then autopilot the clear implementation steps.
And remember this soundbite: autopilot still needs a pilot.
Higher autonomy doesn't remove human responsibility. Copilot can make wrong assumptions, misread requirements, introduce bugs, or miss the outcome you wanted.
So set clear requirements and boundaries up front, then check the results against your acceptance criteria.
The point isn't to make Copilot faster. It's to balance automation and human control for the task in front of you.

## Slide 4

Okay, surface chosen. Autonomy level chosen. Now: who does the work, and what brains do they use?
That's the agent and the model, and they are not the same thing.
Here's the line to remember: the agent is how the work gets done, and the model is the brain doing the thinking.
An agent decides how Copilot approaches the task. It sets the tools available, the environment it runs in, the instructions it follows, and the actions it can take.
A model is the AI system that reasons about the task, interprets context, and generates responses.
Why does the difference matter? A smarter model doesn't magically give an agent more tools or permissions.
And an agent with the right tools won't be equally effective with every model.
Let's start with the agent. Ask what the task requires.
What tools does it need? What environment does it run in? Which files, repositories, or resources must it reach? What instructions should guide it? What permissions? And what kind of output should it produce?
A code change needs repository access and development tools. A task tied to your organisation's own workflow might call for a custom agent with specialised instructions.
Choose the agent for the work it has to do, not for its name.
Now the model. Models differ in reasoning, speed, context handling, quality, and cost or usage.
So ask: how complex is the task? How accurate and deep does it need to be? Does speed matter? How much information must it take in? Are there limits or costs to consider?
A little boilerplate doesn't need the same brainpower as a complex architectural change across multiple components.
Soundbite time: don't bring a rocket to a bicycle race. Match the model to the job, not to the hype.
You may also see automatic versus explicit model selection.
Automatic lets Copilot pick an appropriate model, which is great when you have no strong reason to control it and want less decision fatigue.
Explicit lets you choose, which is handy when the task has specific reasoning or performance needs.
Model availability changes, so learn how to evaluate a model, not a list of names.
Here's an easy way to think about it. What does Copilot need to do? That's the agent. What tools and permissions are required? Agent. How complex is the reasoning? Model. How much speed or depth do you need? Model. Does it need specialised behaviour? Consider a custom agent.
A small documentation tweak needs simple reasoning and limited tools. Understanding an unfamiliar codebase, changing multiple components, running tests, diagnosing failures? That needs the right development tools and a model built for deeper reasoning.
Because names change fast, use a repeatable process.
Understand the task. Work out the tools, environment, and permissions. Assess the reasoning needed. Pick a model that balances quality, speed, context, and usage. Then review the results and adjust.
That process still works when the next shiny model arrives.
And one more thing. Choosing an agent and a model doesn't replace your judgment. You're still responsible for deciding whether the approach is right and the work meets the requirements.
The strongest workflows combine three decisions: where the work happens, how much autonomy Copilot has, and which agent and model fit the task.
Next, we give that agent what it needs to do a good job: context.

## Slide 5

Let's talk about context, which is basically the fuel in the tank.
The quality of what Copilot gives you depends heavily on the context in the session. Repositories, files, issues, Projects, documentation, all of it can feed in.
But here's the twist: more context is not always better.
Too little, and you get incomplete or wrong results. Too much irrelevant, conflicting, or outdated stuff, and Copilot can't tell what matters.
Soundbite: aim for the right context, not the most context.
So how do you build it? Start with what Copilot needs to understand the task.
Say you're updating an authentication flow. Useful context is the issue describing the change, the files that implement authentication, related tests, repository instructions and coding conventions, documentation on expected behaviour, and related pull requests or earlier decisions.
You don't need the whole repository. Focus on the goal, the constraints, the expected behaviour, and the implementation context.
How do you add it? With mentions and slash commands.
Mentions point Copilot at specific files, issues, or other GitHub content when you already know where the answer lives.
Slash commands are shortcuts for common interactions, so you don't have to describe every action in natural language.
Then there are instructions. Context isn't only what Copilot can see. It's also how it should behave.
Repository custom instructions give persistent guidance: coding conventions, testing requirements, project structure, preferred tools, and rules to follow when making changes.
That's brilliant for teams, because you write the guidance once instead of repeating it in every session.
Here's a handy way to hold it. Instructions say how the work should be done. Task context says what work needs doing.
Now the common mistake: thinking more is always better.
Updating one API endpoint? The relevant issue, implementation files, tests, and API docs are great. Unrelated issues, obsolete docs, and files from another subsystem are just noise.
Ask yourself: is it relevant, is it current, does it give a requirement, constraint, example, or useful detail, could it conflict with something else, and does Copilot actually need it?
Watch out for conflicting or outdated information too. If an issue describes an older API version and the code uses a newer one, Copilot has to guess which is right.
Check that sources are current, authoritative, and consistent with the task and the implementation. When they conflict, clarify the expected behaviour. Don't assume Copilot will guess right.
And protect sensitive information. Avoid exposing credentials, secrets, private data, or anything the task doesn't need. Lean on your existing repository and organisation access controls.
Simple rule: give Copilot what it needs, and nothing it doesn't.
Also, think of a session as a conversation, not a single prompt.
For a complex task you might start with the issue and acceptance criteria, add the repository and files, ask Copilot to analyse the existing implementation, clarify assumptions, add documentation, review the approach, and keep going as things evolve.
That beats starting a fresh session every time and losing everything it learned.
Here's your pre-flight checklist. Before a significant task, can you answer these?
Goal: what outcome do I want? Requirements: what must the solution do? Files: where's the implementation? Issues: what background exists? Documentation: what guidance applies? Instructions: what project rules matter? Constraints: what should Copilot avoid changing? Validation: how will I know it's right?
That checklist turns a vague request into a well-scoped session.
The payoff? Less noise, clearer understanding, consistent behaviour, fewer repeated instructions, easier step-by-step work, better traceability, and sensitive data kept out.
Remember: the best workflows give the agent the right information at the right time.

## Slide 6

Here's the plot twist: getting Copilot to finish the task is only half the job.
The other half is closing the loop in GitHub.
Once Copilot gives you a plan, a code change, a document, or a recommendation, it has to become part of the team's work.
GitHub gives you durable artifacts for that: issues, pull requests, documentation, and Projects. They make work visible, create a record, and give people a chance to review.
Soundbite: if it only lives in the chat, it didn't happen.
So turn output into the right artifact. A new requirement or follow-up becomes an issue. A code change becomes a pull request. A decision or explanation becomes documentation. A status change updates a Project. An open question becomes a new issue.
The question to ask after every session: what should exist in GitHub after this work is complete?
Next, traceability. The flow looks like this: business request, issue, Copilot session, changes, pull request, review, merged result.
The issue describes the problem and the outcome. The session develops the solution. The pull request captures the implementation and gives reviewers a place to work. The merged result becomes part of the repository's history.
That's especially handy when several people or agents contribute.
Then validate against acceptance criteria. Don't just ask whether the code looks reasonable.
Ask: does it solve the original problem? Does it satisfy every required behaviour? Were unrelated parts changed? Were tests added or updated? Are there assumptions to confirm? Is anything unresolved?
For code, the pull request is your natural moment for human review. Reviewers examine the changes, understand the purpose, check tests, and give feedback before anything merges.
Copilot generated it? Still needs review. Humans remain responsible.
During review, look at the implementation and the reasoning. Does it match the intended outcome and follow repository conventions? Could it introduce security, performance, or reliability problems? Is test coverage enough? Any unintended changes or technical debt?
One detail worth knowing: by default, Copilot code review leaves a Comment review. An administrator can enable Copilot approvals at the enterprise, organisation, or repository level, and then a Copilot approval counts toward required approvals. So keep review decisions and business acceptance decisions clearly separate in your process.
Not every session finishes everything. Capture assumptions and unresolved work. Create an issue for a known limitation, comment on a decision, update docs, add a follow-up to a Project, or record an unresolved decision for the right team. Incomplete work becomes visible work.
Keep Projects aligned too. They show what's being worked on, what's done, what needs review, what's blocked, and what's next.
A strong workflow lets you answer five questions. Why was this done? Check the original issue. What did Copilot help produce? Check the session output and artifacts. What changed? Review the pull request and commits. Who reviewed it? Check the review history. What's left? Check linked issues and Project status.
That's your chain of evidence. The objective isn't just to get Copilot to finish. It's a workflow where work can be reviewed, understood, tracked, and maintained after the session ends.
Now let's pull the whole orchestration workflow together. Six steps.
Define the work as a clear issue with expected outcome and acceptance criteria. Choose the surface. Choose the session mode. Choose the agent and model. Manage the context. Close the loop.
And now a worked example, with zero coding required.
You're an events coordinator working with an operations manager. Your team already uses GitHub Issues and Projects, and keeps approved planning documents in a private repository.
The manager says: six regional workshops next month, pull together where we stand, flag anything that could stop them going ahead, and get follow-up work organised before Friday's readiness meeting.
That's not just a report. It means reconciling several sources, spotting blockers, routing follow-up work, and supporting a human decision.
Step one: clarify before you define. The manager confirms who needs the result, what readiness means, which sources to use, and how to handle gaps.
Readiness means three things for each workshop: a confirmed venue, an assigned facilitator, and approved materials. All three, or it's not ready.
Sources are the approved schedule, the venue log, the facilitator roster, the materials tracker, and existing preparation issues, as of Thursday at noon.
Missing or conflicting information gets marked as needing confirmation, with evidence cited. No inferring readiness from silence.
The output is a readiness brief for all six workshops plus proposed follow-up issues, without duplicating existing ones.
Decisions stay with people. The manager approves owners and deadlines, and decides to proceed, postpone, or authorise spending. Copilot must not contact suppliers or make bookings.
Step two: write the issue around the outcome. Problem and expected outcome, deliverable and scope, source context, acceptance criteria, constraints and escalation, and ownership and timing.
The acceptance criteria are what make done observable. The brief covers each of the six workshops exactly once, shows all three requirements with source links and the cutoff, and marks anything unclear as "Needs confirmation". Each unresolved requirement links to an issue. The coordinator checks all 18 assessments, and the manager approves before anything gets created.
"Prepare a useful update" leaves reviewers guessing. Six workshops times three requirements gives them concrete checks.
And note this: an accurate account of unresolved blockers is a perfectly valid result.
Step three: let Copilot help draft the issue, but tell it not to invent rules, assign work, or create issues yet. Review with the manager, add real links, confirm dates, then create it, assign the coordinator, and add it to the Project.
Step four: orchestrate. Plan first and review the plan. Compare records by workshop. If the venue log says confirmed but the schedule says pending, show both and ask. Don't pick the convenient answer. Resolve questions with people, then propose follow-up only for the remaining gaps.
The choices are GitHub.com for the record, a session that can read the approved documents and issues, planning first, then interactive for conflicts, and no autonomous changes to assignments or deadlines. Pick an agent with repository and issue-reading tools, and a model suited to comparing several sources.
Step five: close the loop. Save the brief in the issue or a linked document. The coordinator checks the 18 assessments. The manager approves actions, owners, and dates. Then follow-up issues are created and linked, and the Project is updated. Close the readiness issue when its criteria are met, and keep unresolved actions open in their own issues.
The orchestration lies in managing dependencies and approval points, not in writing code.
Final soundbite: treat Copilot as part of your work orchestration process, not as a standalone AI tool.
The value is connecting the right request, context, agent, model, autonomy, and GitHub workflow into an outcome people can review and trust.

## Slide 7

Quiz time! Let's see what stuck. Five questions, and no pressure. Okay, a little pressure.
Question one. A stakeholder says, "improve the checkout experience." What do you do before asking Copilot to implement anything?
Is it: redesign the checkout immediately, create a clear work item, select the most powerful model, or start Autopilot and let Copilot work out the requirements?
The answer is B. Create a clear work item with an outcome, acceptance criteria, ownership, and constraints.
Vague in, vague out. Define the work first.
Question two. You live in the terminal and want to stay there while modifying local files and running commands. Which surface fits?
GitHub.com, the Copilot app, Copilot CLI, or GitHub Projects?
The answer is C, Copilot CLI. Terminal-first work, terminal-first tool.
Question three. The task is complex, there are several possible approaches, and you want an approach you can review before any changes happen. Which mode?
The answer is B, Plan. Plan first, change later.
Question four. Which statement best describes agents and models?
The answer is C. The agent determines how the work is carried out, and the model provides the intelligence to carry it out.
Remember: the agent is the how, the model is the brain.
Question five. Copilot has finished a change that looks like it satisfies the request. What now?
The answer is C. Validate the result against the acceptance criteria and review the resulting changes.
Never merge on vibes. Check it against the criteria.
How did you do? Whatever your score, you've got the orchestration mindset.
Next up, the part everybody secretly wants to ask about: what does all this cost?

## Slide 8

Let's talk money. Before you start any AI-assisted work, estimate its cost in AI credits and compute.
Every Copilot interaction sends information to a model and gets a response back. Models differ in capability, speed, and price.
Good news: GitHub calculates AI credits the same way across Copilot clients, including GitHub.com, the Copilot app, and VS Code. You pay the selected model's rates for the tokens Copilot processes.
Available models, settings, and governance controls vary by client, and compute usage can add to the total.
First, what's a token? A small piece of text a model reads or writes. It could be a word, part of a word, a symbol, or a space.
There are three kinds to know.
Input tokens: your message, attached files, conversation history, and tool results, at the model's base price.
Cached input tokens: input the model already processed and can reuse. These usually cost about a tenth of the input price.
Output tokens: the text, code, and tests the model writes. These usually cost several times the input price.
Now, context adds input tokens beyond what you type. Instructions, attached files, pages or images, earlier messages, repository instructions, tool descriptions, and tool results.
And here's the sneaky bit. With every new message, Copilot sends the earlier messages again.
So the longer the chat, the more each new message costs, even a short one.
Soundbite: long chats are like long taxi rides. The meter keeps running.
How do tokens become credits? On usage-based billing, Copilot measures AI usage in GitHub AI Credits. One AI credit currently equals one US cent.
GitHub multiplies each token count by the model's price for that token type, adds them up in dollars, converts to credits, and deducts them from your allowance.
An AI credit measures cost, not number of prompts. A small question can use part of one credit. A long agent task can use dozens.
Let's do the maths with a model at two dollars per million input tokens and ten dollars per million output tokens.
"Summarise this short policy in two sentences" uses 1,000 input and 200 output tokens. That's 0.002 plus 0.002, so 0.004 dollars, or 0.4 credits.
"Review these service requests, find policy exceptions, draft follow-up actions, and check the results" uses 10,000 input and 2,000 output tokens. That's 0.02 plus 0.02, so 0.04 dollars, or 4 credits.
Ten times the tokens, ten times the cost. These prices are illustrative, and they exclude cached input pricing and cache-write fees, so check the Models and pricing page for the latest.
Next: compute costs. Three terms.
A runner is a machine that runs GitHub Actions jobs. A GitHub-hosted runner is a virtual machine billed by the minute, and larger runners cost more per minute.
A cloud sandbox is an isolated Linux environment GitHub creates for a Copilot session. Copilot clones your repositories into it and runs commands, tests, and changes there, not on your machine.
A cloud session runs in that sandbox, for example a Copilot CLI session started with copilot --cloud. You can continue it from another client, and you don't have to stay connected while it works.
The included Actions allowance is a shared USD amount for standard hosted runners and cloud sandboxes. On GitHub Team and Enterprise Cloud, it also covers larger hosted runners. Failed runs and reruns count.
To check compute on a personal account, go to your profile picture, Settings, Billing and licensing, Overview, then Metered usage, and pick Actions or Sandbox.
Copilot code review reads the changes in a pull request and posts comments with suggested fixes. Each review uses AI credits and Actions compute. GitHub picks the model and doesn't disclose it, so cost per review varies.
Automatic review triggers can start extra paid reviews, so check both credits and compute before turning them on.
Now, the dials that change cost per request.
Model: price per token, plus quality and speed.
Auto, with Efficiency, Balance, or Intelligence: you pay the selected model's rates, maybe with a discount on paid plans. The tier can affect which model applies, but it doesn't cap the cost.
Copilot Fusion, at Standard, High, or Max: you pay each model's rate for every model it uses. High and Max can use more credits than Standard.
Reasoning effort and context window: more effort or a long-context tier can mean more tokens.
Attached context: changes how much input is sent.
Mode and tool permissions: Interactive gives you checkpoints. Autopilot can run many steps and burn more credits and compute. Always ask requires your approval for tools, Assisted approves what a model judges safe, and Allow all runs without asking. Fewer prompts, fewer chances to stop surprises.
And review triggers and effort in your code review settings control how often and how deeply Copilot reviews.
Don't see an option? Update the app, check feature availability by plan, client, and organisation, or ask your administrator, because policies can hide models and preview features.
Now allowances. Included usage is the credit allowance that comes with your plan. Additional usage is anything beyond, and it only charges while the paid usage setting is on.
Individual plans, Pro, Pro Plus, and Max, have a monthly allowance. Paid usage beyond it needs a budget you set.
Business and Enterprise: each licence adds a fixed number of credits to one shared pool, and everyone draws from it. A hundred Business licences at 1,900 credits each share 190,000 credits. Admins can disable paid usage to prevent extra charges.
Unused credits don't roll over. Allowances reset on the first of each month at midnight UTC.
Run out? On an individual plan, upgrade and pay the difference, set a budget, or wait for the reset. On Business or Enterprise, a banner on GitHub.com lets you request more budget from your admin.
One last thing: you may hear "premium requests". Before 1 June 2026, Copilot billed premium request units with model multipliers. AI credits replaced that. You may still see the old terms on older screens and annual Pro and Pro Plus plans.
Soundbite to take home: tokens are the meter, credits are the bill, and the biggest lever is you.

## Slide 9

Your Copilot bill just jumped. Do you panic? No. You investigate.
Here's the rule: when usage rises, compare the report with completed work before you change the budget or the model.
First, who does what. The task owner decides what the task needs and accepts the result. The session operator starts and directs the agent. The billing manager changes spending controls. The repository administrator changes repository settings. Eligible reviewers approve changes.
Checking usage while you work is easy. Open Copilot settings on GitHub.com and look under Usage for your AI credit consumption this billing period.
On the Copilot home page, go to Settings, then Current plan, then View plan. And there's a gauge icon next to the prompt box that opens the Monthly limit panel. Quick glance before you start a long agentic task.
For the full AI usage report, sign in to GitHub.com. Individuals open their billing overview, expand Billing and licensing, and choose AI usage.
Business or Enterprise members use Copilot settings and Usage this cycle. Organisation owners and enterprise billing managers go through Billing and licensing, then AI usage. Anyone can see their own usage, but account-wide reports need a billing role.
Reading the report. The Usage report is the broader billing picture across GitHub products. The AI usage report is Copilot-specific: included and additional credits, model usage, and daily trends. Use them together.
Included credits shows what you've used and when it resets. Additional usage shows charges beyond the allowance. Models and Days switch the chart between usage per model and usage per day. Days is brilliant for spotting the day things jumped.
You can also select Get usage report, choose a time frame, and have it emailed to you.
Open the report in a spreadsheet and compare equal-length periods. The report alone doesn't show time saved or what the work would have cost without AI, so pair it with completed-work records and measured manual time.
Use only an approved tool and data you're allowed to share. Try three prompts with an approved copy.
Find increases: compare two weeks, show total credits and biggest increases by day or model, separate facts from possible causes.
Compare average usage: bring in completed-task counts, and don't count report rows as tasks.
Prepare a team-lead summary: one slide comparing periods, label assumptions, distinguish time freed from cash savings, and don't invent figures. Then check every calculation against the original records.
Here's an example. Weekly usage went from 300 credits to 800. Issue summaries went 80 to 90. Draft comparisons 120 to 130. Report updates 100 to 580.
Report updates explain 480 of the 500-credit increase. So investigate that first.
Soundbite: the table tells you where, not why.
There are four suspects. More tasks. A pricier model. More context per request. Or retries after failed attempts.
Divide each week's credits by the number of tasks finished. If cost per task is the same, the team simply did more work. If it's higher, look at the model, the context, and the retries.
To dig into a session, open the agent's pull request, find "Copilot started work on behalf of" you in the timeline, and select View session. You can also use Sessions in the sidebar or the repository's Agents tab.
View message info shows the model and credits per response. Session spend shows total credits, and Tokens shows input and output. That tells you whether one response was costly or the session was just long.
Watch for cost signals. A powerful model or high reasoning effort: does the task need it? A big Code Review line: are automatic reviews running more than needed? Automations without a limit: each trigger can start another session.
Now spending controls. The billing manager sets them. Give them four answers: who pays, which usage to limit, the amount, and what happens at the limit.
Remember, checking usage shows what's been used. An alert tells people when a level is reached. An enforced limit stops paid usage at the limit. A budget doesn't always stop work. Some only send alerts unless you configure them to stop.
Choose by need. One person's billed usage: a user-level budget, which always stops at the limit. Paid usage beyond included credits: organisation or cost center budget, or an enterprise spending limit. Any charge beyond included credits: disable the AI credits paid usage policy, which is on by default. Expensive models: model policies, which don't cover code review and don't cap spending.
A new budget only counts usage after you create it. It can't cap earlier usage that month.
To set one up: Settings, Billing and licensing, Budgets and alerts. Choose New budget, AI credits budget, pick the scope, enter the amount in dollars, tick Stop usage when budget limit is reached, enable alerts, and create it. Alerts fire at 75, 90, and 100 percent.
If your organisation pays, ask the owner or billing manager. A personal budget won't control that spending.
Autonomous runs need a stopping condition, because a time limit doesn't cap credits. In a repository, open Agents, then Automations, and set AI credit limits per run, daily, weekly, or monthly. Blank means no limit.
Per run stops an active run at its limit, with a 30-credit minimum. Daily, weekly, and monthly block new runs but don't stop an active one. Limits reset at midnight UTC.
Now the habits that keep usage down. First, clear prompts: a goal, relevant context, examples, and a stopping condition.
Vague: "Fix the summary and improve anything else you find." Focused: update one named file so every figure matches the named data file, change only that file, cite the source rows, and stop at the agreed attempt limit.
Vague feedback says, "Try again." Specific feedback says exactly which sentence is wrong, what the figures show, and what to keep.
A useful prompt can be longer than a vague one. Scope, evidence, and a stopping condition cut exploration and corrections.
Soundbite: a precise prompt is the cheapest feature in Copilot.
Start a new chat when you switch to unrelated work, finish a phase like planning, or answers slow down or miss earlier details. Carry forward only checked decisions, sources, limits, and open questions.
Finally, make a personal improvement plan. What do you use Copilot for most? Step-by-step chat or longer agent tasks? Which tasks are most frequent?
Pick one task and one to three habits to try for a week. Define success, then check the usage report and the quality of results afterwards. Share what worked in the Copilot Conversations category of GitHub Community discussions.

## Slide 10

Choosing a model isn't a shopping decision. It's an operating decision.
Compare models by the cost of producing a result that meets the same requirements, not by price alone.
A cheaper model may need more corrections. A pricier one may add cost without improving the result.
Soundbite: the cheapest model is the one that gets it right with the fewest do-overs.
Here's how to test it. Give each model the same task, like correcting a summary using only approved figures. Track credits and attempts, and check every changed figure.
And a model change never authorises broader access, changes to source figures, or spending beyond agreed limits.
Four questions before you start.
What does done look like? For example, every figure matches the approved source, and every statement about growth or margin is right in direction and size.
Which costs will you compare? Credits, retries, and human review effort, until the result meets requirements.
Is it one task or several? Mixed work drags old context into every request. Matching a report to figures and removing a client's name are separate tasks.
And who pays? Find out which account is on the hook, like the team's organisation budget owned by the billing manager.
Now, the three groups of models in the Copilot model menu.
Fast and cost-efficient: lightweight models, favouring speed and lower cost.
Versatile and highly intelligent: mid-tier models balancing speed and capability.
Most powerful at complex tasks: reasoning models for work needing deeper reasoning.
The names don't tell you the price, so check the rates.
Let's compare, using fictional model names and illustrative prices. The same job: 100,000 input tokens and 10,000 output tokens, no caching. About a long chat with a few attached files.
Example Fast Model A: 10 cents in, 50 cents out per million tokens. The job costs 0.015 dollars, so 1.5 credits.
Example Versatile Model B: 2 dollars in, 10 out. That's 0.30 dollars, or 30 credits.
Example Reasoning Model C: same prices as B. 30 credits.
Example Reasoning Model D: 10 dollars in, 50 out. That's 1.50 dollars, or 150 credits.
Three lessons. The same job costs 100 times more on Model D than on Model A. Save the priciest models for work that clearly needs them.
"Most powerful" doesn't always mean "most expensive". Models B and C cost the same.
And long context costs more. Some models charge a higher rate above an input threshold. Imagine Model D doubling its input price above 272,000 input tokens.
To check a price, hover over any model in the model menu. The card shows the description, cost per million tokens in AI credits for input, cached input, and output, and the max context.
Now Auto and its tiers. Select the tier name in the Auto row, like Balance, to open Optimised for.
Efficiency favours lower cost for routine requests. Balance balances speed and intelligence for everyday work. Intelligence prioritises capability and can pick a higher-priced model.
All three can use the same models, so no tier guarantees a fixed price. For a cost trial, pick a specific model to keep the comparison fair. On GitHub.com, hover over a response to see which model Auto used.
What drives an Auto request's cost? The model it picks, the tier, and the tokens.
Example: same job twice. First, Auto picks Model A for 1.5 credits. Second, it picks Model B for 30 credits. Same tokens, same setting, twenty times the cost, because Auto chose differently.
Auto only switches at natural breakpoints, or when the work changes significantly, so it doesn't throw away cached context every message.
Then Copilot Fusion, if your client offers it. It can use more than one model per request.
Standard balances cost, quality, and speed and uses one model per task. High suits substantial, well-scoped tasks where extra calls are worth the time and credits. Max is for the deepest reasoning and most thorough analysis.
Standard is on every plan. High and Max are on Pro Plus, Max, Business, and Enterprise. If Max doesn't appear, a policy may disable a model it needs.
There's no separate Fusion charge. You pay each model's standard rate for each model used, so High and Max can cost more than Standard. Hover over the effort level name to see which models were used.
Fusion keeps the main conversation on the same model where possible to keep cached context, and helper models, like a reviewer, only get the context they need.
Now match model to work. For business tasks, start here.
Drafting from approved sources: Auto or Fusion, step up to a versatile model.
Updating a summary to match approved figures: Auto, Fusion, or versatile. Step up to a reasoning model only if deeper reasoning is needed. Avoid starting on the most expensive.
Comparing drafts or checking a report against source figures: Auto or Fusion, then a versatile model if discrepancies are missed.
Reading a usage-chart screenshot for the highest-usage day: a fast model that supports images. Step up if it misreads clear labels, and verify against the report. Never guess from unreadable labels. Use the report data.
To try it live: select the Copilot icon on GitHub.com, use the model button below the prompt, hover to read price cards, and pick Auto or a model. Under Auto, choose your tier.
Check context before sending with the plus button, and select only the sources the task needs. Pick a repository under Work in a repository if needed.
Reasoning effort and context window: start with defaults. Raise effort only after checking requirements, tests, files, failure evidence, and permissions. Raise the window only if the material doesn't fit.
Both can increase tokens, credits, and response time. A bigger window is capacity, not tokens used, but you pay the long-context rate once a request crosses the threshold.
Set these before the session and keep them. Changing model, effort, or window mid-session resets cached context, so the next request pays full input price.
In the Copilot app, choose a specific model instead of Fusion to see Effort from Low to Max and the Context window.
And compare the cost of the whole task. If Model A needs three attempts, that's 4.5 credits against Model B's 30 on the first try. A is cheaper, unless the three attempts cost a reviewer an hour. Then B may be better value.
Before stepping up: state the requirement and how to test it, check the agent has the files, failure evidence, and permissions, and only then step up the model or effort.
Soundbite to finish: fix the brief before you buy the bigger brain.

## Slide 11

Let's talk about keeping your agent on a leash. A long, comfy, well-governed leash.
The big idea: limit the agent's access to what the task requires.
Checking a report against approved figures does not need client contracts or passwords.
That's least privilege. Give the agent only the access the task needs. Low-risk actions that someone approved and that you can undo can run on their own. Riskier actions need a person's approval.
Soundbite: if the agent doesn't need it, the agent doesn't get it.
Here are the boundaries to check before you start.
Repository and files. Allow changes only to files the task needs, like one report file. List them in the issue, and before accepting the work, check which files the agent actually changed.
Tools and actions. Allow only what's needed to inspect, edit, and test. The repository administrator limits connected tools and internet access. On GitHub.com, choose Always ask under Tool permissions.
By default, Copilot's internet access allows locations used to install tools, packages, and libraries, so a task can add outside code. Only a repository administrator can block those downloads, and blocking them stops tasks that need outside code to build or test.
Connected services and credentials. Don't give the agent anything the task doesn't need.
Approval settings. Keep human approval for riskier actions. The repository administrator keeps Require approval for workflow runs enabled.
On GitHub.com, the Environment menu offers Cloud, Actions, and Remote, and Cloud is the default, running in a cloud sandbox. Without write access to a repository, your Copilot use there is read-only.
GitHub builds in protections for Copilot in the cloud. It can't push directly to the default branch. It works on a separate branch, and changes land only after a person reviews and merges them, unless someone gives an automation a merge tool.
It only gets secrets an administrator adds for it. Workflows on its pull requests wait for approval from someone with write access. A firewall limits its internet access by default.
Commits name Copilot as author and you as co-author, with a link to the session log.
But remember, these protections limit what the agent can do. They don't prove its work is right. You still review every change and every request for more access.
Next, mode and tool permissions.
Interactive lets you guide each stage and catch misunderstandings early. Plan, in the Copilot app, uses credits, but reviewing the approach first can avoid wasted implementation. Autopilot can mean more model calls before you step in, so agree scope and a stopping condition first.
Example: correcting report figures doesn't include preparing leadership slides. Reviewing the plan catches that extra work before it spends credits.
Tool permissions: Always ask checks every time, great for learning and higher-risk work. Assisted auto-approves requests that pass a safety check, and it's marked experimental. Allow all runs tools without asking. Use it only for a bounded, approved task in a constrained environment.
To set them: select the Copilot icon, open the Mode button, pick Tool permissions, and choose.
Permissions don't override enforced policies, and pausing for approval doesn't cap tokens, because work before the pause already counted.
Policies and connected tools. The organisation owner sets what features, models, and integrations are allowed, and organisation policies can't override enterprise ones. Before enabling a capability, ask: does the task need it? Does it upload or keep information? Could it add usage or charges? Is it a preview?
Turning on a feature never approves a task or caps spending.
Four options often get confused. A prompt is the immediate request. Instructions are reusable guidance within a scope. A skill is a reusable workflow for a kind of task. An MCP server is a maintained connection exposing approved tools or external context.
None authorises a task, grants extra access, proves an output is correct, or replaces review.
When to use MCP? If a policy system outside the repo changes frequently and the team keeps needing current records, a governed MCP connection is worth it. For a one-time comparison, attaching an approved current export is usually enough. Settle who can access the source, what data you may share, which tools are read-only, who approves actions, and how it affects cost.
Now the key distinction: two controls guide, two enforce.
Repository instructions and task instructions guide. The agent may not follow them every time.
Permissions and policies enforce what it can access. Required reviews and checks enforce what can merge.
Soundbite: instructions are a request, permissions are a lock.
Merging adds the pull request's changes to the project. A required review can block the merge, but it can't stop the agent from making the edit.
Example rule: two different authorised human reviewers, a code owner and a second reviewer, and neither may have collaborated with Copilot. People who start or steer the task count as collaborators. Also find out who can skip the requirement.
Reuse context sensibly. Provide the report and approved figures, not client contracts or every earlier draft. But keep enough evidence to check the result.
Use @ mentions to attach files, folders, issues, pull requests, discussions, or repositories. Mentions don't bypass access controls or authorise changes.
Put standing rules in .github/copilot-instructions.md and the one-off task in the issue. Keep a plan file, like plan.md, for work across chats, and attach it when you start a new chat.
Custom agents. A custom agent is a specialised Copilot with its own instructions and tools. One person acts as the orchestrator, picking the agent and checking each handoff.
Three examples: figures-checker, which reads and searches only. summary-updater, which reads, edits, and searches. client-redactor, which removes client names before a report goes out.
The agents don't hand work to each other. The orchestrator moves it, and every handoff is a human checkpoint. Leave "edit" out of the tools list and the checker can't change files. That's least privilege for an agent. Leave tools out entirely and it gets every tool.
Each agent is a Markdown file in .github/agents. To assign one, open the issue, choose Assign to Agent, pick the custom agent, add an optional prompt, and select Assign. That starts a session and uses credits, so only assign approved tasks.
To create one: Agents tab, select Create a custom agent, rename the file, fill in the name, description, and instructions, and commit. Organisations can share agents from their .github repository.
VS Code supports instruction files and custom agents too. Tool availability and approval are separate, so making a tool available doesn't bypass approval.
Protect secrets and personal information. Use fictional data in practice. Keep credentials, client contracts, and unnecessary personal data out of prompts, attachments, logs, and outputs. Use organisation-approved AI tools, not personal accounts. If an agent needs a secret, an administrator configures it before work starts. Never put secret values in prompts. If the agent asks for sensitive data or broader access, stop and escalate.
Finally, keep humans in the loop. Require an owner's decision before irreversible actions, broader access or spending, sensitive-data exposure, unclear requirements, or external sharing. An instruction alone isn't approval.
Approvals come in order. Someone with write access approves waiting workflows. Automated checks and Copilot code review give evidence, not approval. Eligible reviewers approve the pull request, and the task owner accepts the business result. Keep them separate.
For this example, keep Allow Copilot to approve pull requests disabled under Settings, Copilot, Code review, Approvals, so designated humans satisfy the rule.
Remember: automation does the lifting, people hold the keys.

## Slide 12

Here's a hard truth: an agent saying "all requirements met" is not evidence. It's a claim.
Review the evidence before accepting the work, and stop the session if something looks wrong.
You remain accountable for every deliverable. Accept AI-assisted work only after checking it against its sources.
Soundbite: the agent holds the pen, but you sign the page.
Before the agent starts, the task owner writes a task requirements record in the issue description, so reviewers and the agent read the same text.
It covers the approved repository and the files the agent may change, the files it must not change, the allowed change, the attempt limit, the reviewers, the escalation contacts, and the stop triggers with immediate actions.
Here's what it looks like. Repository: the approved reporting repository. May change: the Q3 summary file. Must not change: everything in the data folder. Allowed change: make every figure and statement match the Q3 figures file. Attempt limit: two, then the report owner decides. Reviewers: a report reviewer and a second eligible reviewer. Escalation contacts: the report owner and the security team.
For boundaries, the task owner chooses the permitted autonomy based on risk and records file, attempt, and spending limits. Administrators apply the enforceable controls, and named people monitor team agreements. Every stop trigger gets a contact and an action.
Then validate against the original requirements.
Read the diff before you trust the agent's summary. On the pull request, select Files changed.
Connect each requirement to evidence. List changes outside the approved files, including the figures file and any workflow or configuration files. If there are none, record that. Give unresolved findings to the task owner.
For a report correction, acceptance criteria cover the figures, comparisons, supported claims, and permitted files. If a rule is missing, like rounding, ask the owner.
Here's the worked example. Two proposals both say "every figure matches."
Proposal one corrects the summary to 16.8 million dollars. Proposal two changes the Total row in the figures file to 16.9 million so the summary matches.
Only the first keeps the approved figures as the source. Inspect the changed files, and request changes on the second: restore the figures file and fix the summary.
Soundbite: if the answer key got edited, the test isn't passed. It's rigged.
The same method works for any deliverable. Check the draft against approved sources, required content, and privacy rules, however cheaply Copilot produced it.
When reviewing, the accountable reviewer withholds approval for unmet requirements or unchecked changes. Ask for a correction that names the evidence, the permitted files, and the checks to keep.
Workflow execution, pull request approval, and business acceptance are separate decisions. You can't merge a draft pull request, and marking it ready for review is a separate step from approving. For training practice, choose Comment, keep it as a draft, and don't merge.
Now transparency. Anyone should see what the agent did, with what information, and who decided what.
Leave a record that someone can follow without reconstructing the chat. Include the business purpose, allowed work, Copilot feature, and how AI helped. The sources and files you gave it and the actions it performed. The changes, checks, results, and unresolved failures. Assumptions and unchecked cases. Review and approval decisions and who made them. And the known-good version the recovery owner identifies, plus the approved recovery procedure.
Write it in the pull request description and link the agent session. If no one can check the evidence, withhold the merge.
And know when to stop and escalate. Use your organisation's existing contacts.
Unclear requirement, owner, or authority: pause and record the question. Contact the manager or process owner.
Unrelated edit or a request for broader access: withhold the merge or the access, keep the evidence. Contact the system owner or security team.
Possible exposure of secrets or personal data, including a Push Protection alert when GitHub blocks a push containing a detected secret: stop the action, and describe it without copying sensitive values. Contact security or privacy.
Repeated failure or the agreed usage limit: stop the attempts, and summarise the attempts, cost, and failure evidence. Contact the task owner.
Unexpected change to a live system: stop the agent's actions and follow the approved restore process. Contact the recovery owner and the change or incident manager.
Important: stopping doesn't undo existing changes. Stop the session, and check separately for other workflows or outside activity. Keep evidence without secrets, make no further changes while the owner assesses, and let the recovery owner decide whether to restore the known-good version.
Take-home line: trust, but verify, and write down what you verified.

## Slide 13

Round two of quiz time! Seven questions this time. Stretch those brain muscles.
Question one. After a long chat about a report with the figures file and two drafts, the owner types "Check it again." Why might that short request use many tokens?
The answer is B. The input includes the earlier conversation, attached files, and tool results, not only the new message.
Short message, long meter. Copilot resends the history every time.
Question two. Two weeks of credits. Issue summaries 80 to 90. Draft comparisons 120 to 130. Report updates 100 to 260. Total 300 to 480. What do you investigate first?
The answer is A. Report updates explain 160 of the 180-credit increase. Check the number of tasks, the model, the context, and the retries.
Find the biggest mover first.
Question three. You need to update a summary using an approved figures file. How do you choose model settings?
The answer is C. Start with Auto on Balance or Copilot Fusion on Standard, check the result, and increase capability only if the task still falls short.
Earn the bigger brain.
Question four. You put "Never change the approved figures" in the prompt. How do you treat that?
The answer is B. It guides Copilot, but you still verify which files changed before accepting.
Remember: instructions are a request, permissions are a lock.
Question five. The agent says every figure matches, but the changed files show it edited the Total row in the approved figures file. What do you do?
The answer is C. Request changes: restore the figures file and correct the summary instead.
Question six. To check a summary against its source figures, what do you attach?
The answer is A. The summary and the figures file only. No client folder, no old drafts, no contract.
Less context, less risk, less cost.
Question seven. A more capable model gives a confident explanation for a changed figure but doesn't identify the source row. What should the reviewer do?
The answer is C. Require the source row, verify the figure, and record uncertainty if the source is incomplete.
Confidence is not evidence. Show me the source row.
Great work! Let's wrap this module with a checklist.

## Slide 14

Here's your take-home: the operating checklist. Two moments matter. Before you start, and before you accept.
Before starting, record the task requirements, acceptance criteria, owner, and authority to act.
Choose a starting model that fits the work, and define the evidence that would justify stepping up.
Limit sources, files, tools, and connections to what the approved task needs.
Set the spending boundary, attempt limit, and stop triggers.
Before accepting, review the task branch and pull request for unrelated or unauthorised changes.
Verify important claims and figures against named approved sources, and record any uncertainty.
Confirm required checks and eligible human reviews are complete.
And have the accountable task owner accept the business result. Copilot output, tool access, and automated checks don't replace that decision.
Think of it as one connected decision. Define the task, choose the model, permit only necessary sources and tools, set spending and stopping boundaries, review the evidence, and keep a human accountable.
Soundbite: define it, limit it, check it, own it.
Pin that one up next to your monitor.

## Slide 15

New section, and a new superpower: designing agentic workflows as a business person.
Think about where your team's time goes. Reading requests, preparing reports, checking documents, hunting for the work that needs attention.
An AI agent can help with all of that. But "handle the work" is not a workflow.
A useful workflow needs a defined purpose, reliable information, and clear limits.
Here's the tool. GitHub Agentic Workflows lets you describe repository automation in Markdown, the readable text format used for many GitHub documents.
Those instructions are compiled into workflows that run through GitHub Actions, GitHub's automation service.
A workflow has two halves. Configuration decides when it runs and what it can access or change. Instructions describe the work the agent should do.
GitHub's documentation has a nice example: a weekly issue activity report. The configuration sets the schedule and the output action. The instructions describe the report to prepare.
Now, your role. You are the business designer.
You explain what the process should accomplish and what makes the result acceptable.
A technical colleague or a coding agent can help create the files, but you review whether the implementation matches your intent.
Soundbite: you don't need to write the code. You need to write the intent.

## Slide 16

So you want to automate something. Fantastic! First question: is it the right something?
Start with a task people already perform and name the difficulty you want to reduce.
"Use AI to manage work" is a wish. Not a result.
Compare it with: "Prepare a source-linked summary of recent issues so engineering leads don't have to read every issue before their weekly planning meeting."
That names an audience, an output, a purpose, and the difficulty it removes.
An issue is a GitHub record used to track a request, question, or problem.
Reading many issues to spot themes needs interpretation. Checking whether one field is empty just needs a fixed rule. Match the approach to the work, and don't sprinkle an agent on every step.
Soundbite: don't hire a detective to check a checkbox.
Next, repetitive work versus unresolved ambiguity.
Repetitive doesn't mean identical. Requests can use different wording but still follow an agreed intake process, and an agent can help interpret them.
But separate unclear input from unclear process.
Unclear input: a request says a guide is confusing but doesn't say which page. The workflow can spot the gap and draft a clarification question.
Unclear process: nobody agreed who can approve changes to the guide. That has to be resolved first.
A stronger model can't invent a business policy that doesn't exist. Automate a defined process, not an organisational disagreement.
Check inputs, outputs, and context. Stable inputs have a predictable shape even when the content varies. An issue has a title and description. A report has agreed sections, a period, and links to supporting records.
Look at real examples before you design. If essential information is often missing, fix the intake or add a clarification path. Don't assume an agent can reconstruct missing facts.
The agent also needs context, like category definitions and handling guidance. Make sure it's current, accessible, and authorised. A policy in someone's memory isn't workflow context.
Define measurable criteria before you generate anything. "Write a good report" isn't testable.
Better: required sections are present. Counts follow the agreed date range and selection rules. Significant findings link to source issues. Recommendations are separate from recorded facts. Missing information is flagged, not invented.
Test with representative inputs, including incomplete and conflicting ones. One fluent result on an easy example proves nothing.
Now weigh frequency, volume, and value. A weekly report covering many issues may beat a daily task on one simple record.
Compare current effort with the new work automation brings: reviewing outputs, correcting mistakes, maintaining instructions, and investigating failures. Agentic Workflows can incur both Actions execution costs and agent inference costs.
Illustration: cut a report from 60 minutes to 15 minutes of review plus 10 minutes of average correction, and you save 35 minutes before maintenance and service costs. Those aren't product benchmarks. They show that gross time saved isn't net benefit.
Value can also mean more consistent handling or earlier visibility of unresolved work. Name who benefits, and how you'll see it.
Assess risk and keep humans accountable. A wrong draft is different from a published statement or an unauthorised assignment. Name the process owner, who reviews consequential outputs, and how errors get corrected.
Don't automate when: a fixed rule already does it reliably, decision criteria or ownership are unresolved, the information is unavailable or inappropriate to use, nobody can evaluate the result, the action exceeds delegated authority, or review costs outweigh the benefit.
Or narrow the scope. Preparing information for a decision can be fine while the decision stays with a person.
Choosing a pilot. A pilot is a limited trial to evaluate the design before broader adoption. Choose something inspectable and containable. Don't start with the biggest process just because it eats the most time.
Three candidates. Checking whether a page link is present: a predictable completeness check that may need only a fixed rule. Summarising similar documentation concerns: interpretation across different descriptions, a bounded task with a reviewable result. Approving changes to published policy: a decision that stays reserved for the authorised person.
The second is the strongest start for agentic analysis. The first might not need AI. The third includes an authority decision that shouldn't be delegated just to save effort.
Before the pilot, record current effort and common errors. During it, compare the same measures, including reviewer effort. If people spend longer checking a summary than writing it, the design hasn't proved its benefit.
Also hunt for omissions. A report can contain only true sentences and still miss the concern your audience cares about most. Review source coverage as well as accuracy.
Finally, separate acceptance requirements from improvement targets. Authorised access, the right audience, and no invented commitments are conditions of use. Reduced preparation time is an improvement.
Don't average them. Saving time doesn't make up for sending information to the wrong audience. A sensible decision might be keep testing quality while withholding publication permissions.
End with a clear recommendation: proceed with a bounded pilot, improve the process first, or keep the task human-led, with the evidence and open questions.

## Slide 17

Now we map the business process. Think of it as a recipe card for the agent.
A process map describes how work moves from a starting event to a result. A table or numbered list is enough. No diagram or technical file required.
Start by watching how a person does the task today. "Prepare a report" hides several activities: select records, read discussion, calculate measures, interpret themes, check claims, deliver the result.
Mapping them shows what the agent needs and where people stay involved.
First, the trigger, inputs, and context. A trigger starts the workflow. GitHub Actions supports repository events, schedules, and manual starts. A new issue might start triage. A schedule might start reporting.
Be specific about what should and shouldn't cause a run. Opening an issue, editing it, and adding a comment are different events. Switching them all on without a purpose creates repeated work.
Separate inputs from context. Inputs are the records being processed, like issue descriptions and selected comments. Context is the instructions to interpret them, like reporting requirements or approved categories.
Open a repository's Issues tab and look at real descriptions and discussion before you decide what you can rely on.
Define scope explicitly. Recent issue activity differs from all unresolved issues. An old issue can stay open without being created in the reporting period.
Then steps, transformations, and decisions. A transformation turns information into something more useful, like grouping descriptions into themes or condensing a discussion. Counting and selecting dates can usually use fixed operations rather than model judgement.
A decision picks the next path. "Are all mandatory sources available?" decides whether to continue or record a failure.
Here's the illustrative map, based on GitHub's reporting use case.
Start: establish repository and period. Is the scope authorised? Configured workflow, and the owner approves scope.
Retrieve: obtain the selected issues. If a mandatory source is unavailable, stop and report the gap. Tools do this.
Measure: calculate agreed counts, with the same date and inclusion rules every time. Repeatable operations.
Analyse: turn descriptions into themes and unresolved questions, marking unsupported or conflicting information. The agent interprets evidence.
Validate: compare the draft with reporting criteria. Correct bounded problems or route unresolved failures. Checks and a reviewer.
Deliver: create the report in the approved destination, confirm delivery, and don't blindly duplicate a failed attempt.
Use: consider recommendations during planning. Accept, reject, or ask for more. Responsible people.
Soundbite: let the machine count, let the agent interpret, let the human decide.
This is a business map, not a list of technical jobs. GitHub Actions uses jobs and steps on a runner, the environment doing the work. An implementer translates your map into those.
Include tools, outputs, and human boundaries. A tool gives the agent a capability. Name the operation, not the product. "Read issues from the selected repository" beats "use GitHub."
Define the output as a deliverable: contents, recipient, destination, and evidence. "Summary completed" isn't enough.
Mark the boundary between preparing information and making commitments. The agent can identify unresolved questions. The planning team decides what work to take on. Include human review as a step with a named role.
Exceptions belong in the same design. Missing facts need clarification. Denied access needs a failure path. A disputed policy needs escalation. Without these, a workflow can look successful while delivering incomplete work.
Now trace one real item through the map, using the actual submitted title and description, not an idealised one.
Say the description reports a confusing instruction but doesn't link the page. The first useful result might be a missing-information finding, not an edit. Your map should show who prepares the question, whether sending it is authorised, and how the answer re-enters the process.
After the fact is supplied, does the process re-read the updated issue? Does a person restart it? What from the last attempt still matters? These are design questions, not details for the agent to invent.
Compare routes. Details present: do the defined analysis, keep source links and scope. Requester omitted a fact: send an authorised clarification, keep the pending question. Can't read a mandatory source: record an operational failure, keep the affected work. Approved references conflict: refer to the responsible owner, keep both references.
"Needs more information" can hide different responsibilities. A requester can supply a page link. They can't resolve a denied permission or decide which policy wins.
Finally, make handoffs visible. A handoff transfers work between the agent, a tool, or a person. For each, say what's passed, who receives it, and how they know to act.
A report stored but never brought to the reviewer's attention doesn't support the process. An escalation to an unmonitored destination isn't human involvement.
Walk the map through with the people who do the work. Ask for hidden checks, likely exceptions, and the point where they consider their part complete. Resolve disagreements before you translate the map into configuration.

## Slide 18

Let's talk about who's allowed to decide what. Decision rights.
Decision rights describe who may decide and who stays accountable. They stop a recommendation from quietly turning into an authorised action.
Soundbite: a recommendation is not a permission slip.
Use three categories to talk it through with stakeholders. They aren't GitHub permission settings. Your implementation has to support them with real controls.
Agent-owned: the agent completes a bounded decision without case-by-case approval. Example: grouping issue descriptions into draft report themes using agreed criteria.
Human-approved: the agent prepares a proposal and a person authorises the controlled action. Example: proposing documentation changes in a pull request that needs required review before merging.
Human-only: an authorised person decides, and the agent may only organise supporting information. Example: approving a policy exception or committing a team to a deadline.
Assign rights by consequence, evidence, and reversibility. A low-impact draft is easy to review and fix. A public commitment is not. And agent confidence is never a substitute for delegated authority.
Be precise about the action. Recommending a category, applying a label, assigning an owner, and promising a response are four different things. Permission for one isn't permission for the others.
Now approval points. An approval point needs four things.
The exact action being authorised. The person or role who can authorise it. The evidence that person reviews. And what happens after approval, rejection, or no response.
A pull request is a review surface, but opening one doesn't establish every approval requirement. Required reviews and repository controls must enforce the boundary.
And a prompt saying "wait for approval" is not an approval mechanism. Ask the implementer to show how the action is blocked while approval is pending. If no mechanism exists, keep that action as a manual step.
Three responses that sound alike but aren't.
Clarification asks for a missing fact, like which page a documentation issue concerns.
Escalation refers a decision beyond the workflow's authority or expertise, like sending conflicting approved instructions to the policy owner.
Stopping prevents the work proceeding when a mandatory condition isn't met, like not publishing a complete report if a mandatory source couldn't be read.
An escalation should include the source item, the unresolved question, the reason for referral, and what was done or withheld. Name the receiving role and how the handoff is recorded. Notification is not resolution.
Define stop conditions in advance: denied access, unavailable mandatory sources, failed validation after the allowed correction attempts, or a request outside authorised scope. Stopping safely should produce an explicit failure or pending state. Never a success message.
Now match authority to technical access. GitHub documents read-only access by default for agentic workflows, with controlled writes through declared safe outputs, like creating an issue. That's supported output without unrestricted write access.
But a safe output doesn't guarantee content is accurate or human-approved. Creating a report issue still publishes to that repository's audience.
Review instructions, tool access, permissions, and allowed outputs together.
Give reviewers a decision they can actually make. "The agent recommends this" transfers little but confidence.
For a documentation change, the reviewer should see the original concern, the proposed wording, the relevant guidance, and unresolved assumptions. Then they can accept, request a revision, or reject with a reason.
Keep review proportional. Someone checking that a summary preserves source meaning may not have authority to change policy. Route policy decisions to the right owner.
If a proposal changes after review, decide whether it needs renewed approval. An earlier yes shouldn't silently authorise a materially different action.
Now competing instructions. An issue might ask the reporting agent to assign work right now, though its role is only to prepare recommendations.
A request is information to evaluate, not permission to expand the workflow. Identify it, preserve the boundary, and refer exceptions to the owner.
And "it's urgent" doesn't remove approval requirements. Urgency can justify faster escalation, not a different decision-maker unless your organisation has defined that.
Finally, define what pending means. A workflow can finish its part while the decision remains open. Distinguish completed preparation, awaiting a human decision, and failed execution.
If review gets no response, set a reminder or referral route. Don't treat silence as approval.
Those states let people see what needs attention without reading every run log, and stop a successful automated step being mistaken for acceptance of the recommendation.

## Slide 19

Time to choose a workflow pattern. A pattern is a reusable way to organise work.
The golden rule: choose it from the question the process needs to answer, not from the tools you want to try.
Soundbite: start with the question, not the toy.
Here are six patterns that help describe business requirements. They aren't a menu of GitHub workflow types.
Triage: new work needs initial handling. You get a request summary, missing information, and a proposed next step.
Reporting: an audience needs an overview of activity. You get a bounded summary with measures, findings, and source links.
Monitoring: a defined condition needs repeated checking. You get a relevant alert or a clear no-action result.
Review: an existing artifact needs comparing with criteria. You get specific findings supported by evidence.
Classification: items need consistent grouping. You get categories with reasons and uncertainty handling.
Escalation: an exception needs another person's decision. You get a useful handoff to an authorised role.
GitHub documents issue triage and reporting as agentic use cases. Its tutorial also shows a pull request reviewer checking test coverage. The transferable lesson is review means comparing against explicit criteria. A business reviewer might check required sections or consistency with approved guidance.
Now the differences that trip people up.
Triage prepares work for handling. Classification may be one part of it, but a correct category doesn't tell you the next action. A request can be classified correctly and still lack essential details.
Reporting explains a selected set of activity for an audience. Define period and measures. "Issues opened this week" and "issues still open" answer different questions. Calculate counts with repeatable operations.
Monitoring looks for a condition, not just something new. Define what triggers an alert, what clears it, and when another is justified. If you need repeat suppression, the implementation must keep a record of earlier alerts. Don't assume the agent remembers previous runs.
Review names the location, the criterion, and the evidence. "This needs improvement" tells nobody what to inspect.
Classification depends on category definitions. Decide whether one category, several, or uncertain is allowed. On GitHub, labels can represent categories, but a proposed category doesn't automatically create or apply a label. Select Labels to see a repository's scheme.
Escalation handles exceptions needing authority or expertise. It shouldn't be the default for every missing fact when a clarification question would do.
Success and exit conditions match the pattern. Triage should cut the effort to understand and route a request. Reporting should be accurate and traceable. Monitoring should surface relevant conditions without noise. Review findings should be specific enough to act on.
An exit condition says when a run ends: a validated report delivered, an escalation recorded, or a monitor finding nothing. Define unsuccessful exits too, like unavailable mandatory information. Never let a workflow run on until it produces an answer.
Watch for five anti-patterns.
One workflow for everything: broad access and unclear completion.
AI for fixed checks: unnecessary interpretation replacing a predictable rule.
Forced certainty: every item gets a category even when evidence is thin.
Review without criteria: opinion instead of a checkable finding.
Automatic commitments: a suggestion becomes an assignment or promise without authorisation.
Combine patterns only when the purpose is clear. Triage may classify and escalate, but scheduled reporting usually deserves its own scope, audience, and completion criteria.
To choose, complete the sentence: "The recipient needs to know..."
"What happened across our requests this week?" That's reporting. "Which requests now meet the condition for attention?" Monitoring. "What is this new request asking for, and what's missing?" Triage. "Does this proposed guide meet our publishing checklist?" Review.
A weekly report might mention an unanswered request, but it doesn't replace monitoring if the team needs an earlier alert. And a stream of alerts doesn't give the coherent overview for a planning meeting.
Choose the smallest combination that answers the question. If a workflow only recommends categories, don't add assignment and publication just because they could follow.
Classification works better with examples and boundaries. A question asks how existing guidance works. A change request asks for different guidance. Both can mention the same page.
"Where is the access procedure?" and "The access procedure needs a new approval step" use similar words but need different responses. Include boundary examples, and decide how to handle mixed intent. That's an illustrative design choice, not a GitHub default.
Finally, use measures that expose weaknesses. For classification, look at wrongly assigned items and ones that should have stayed uncertain. For review, check unsupported findings and missed problems. For monitoring, check unnecessary alerts and missed qualifying cases.
A monitor can cut noise by sending almost nothing, and miss everything important. A reviewer can find more concerns and create an unreasonable checking burden.
Agree the balance with the recipient before the pilot. Don't count comments, categories, or reports as value. The output should make the next decision easier or more reliable.

## Slide 20

Now we write the workflow specification. This is your contract with the implementer.
It explains what the workflow must do, what it must not do, and how its result will be judged.
You don't need configuration syntax first. Start with the business requirement, then work with an implementer or coding agent to express it using supported capabilities.
How it connects to files: an agentic workflow source file lives in .github/workflows. The Markdown has configuration at the top, called frontmatter, followed by natural-language instructions.
That source compiles into an Actions .lock.yml file. Review and commit both. The Markdown describes the workflow, and the compiled file lets Actions run it.
Five settings to recognise. "on": what starts the workflow. "permissions": what access is configured. "tools": which capabilities are available. "safe-outputs": which output actions are allowed. "engine": which agent engine does the work.
That's not a complete configuration. Use current agentic workflow guidance rather than copying random Actions syntax.
Write instructions you can test. "Review the issues and make a useful report" is a wish.
Better: review issue activity for the agreed repository and period, calculate the defined measures, summarise recurring themes, identify unresolved questions using approved criteria, link significant findings to source issues, separate recommendations from facts, flag unavailable information, and don't assign work or promise dates.
That names the work, the evidence, the boundaries, and the output.
Define words like important, blocked, or ready. An open issue isn't necessarily blocked. Say what evidence establishes it, and what to do when discussion is inconclusive.
Agent, model, tools, and permissions. The model supplies reasoning. The agent uses it with instructions, tools, and an environment. The engine setting selects a supported agent engine. It isn't the same as a model selector in every Copilot experience.
For model strategy, consider quality, source volume, response time, cost, and organisational restrictions. Compare supported configurations on the same cases. A more fluent model isn't better if it invents facts.
Describe tools by operation: read scoped issues, read approved guidance, deliver the report. Reading an issue doesn't mean permission to edit it.
Keep permissions separate from instructions. "Don't modify source issues" is helpful guidance, but access and allowed outputs must also enforce it. Never put credentials in prompts or workflow documents.
Soundbite: say it in the prompt, lock it in the permissions.
Assembling the spec, extending GitHub's weekly report. It's illustrative, not a runnable configuration.
Business objective: a concise issue activity report so maintainers can review themes and unresolved questions before planning. Planning decisions stay out of scope.
Trigger: the agreed weekly schedule, with the cutoff and date range defined separately from execution time.
Inputs and context: issue activity from the named repository and period, plus approved criteria, with mandatory sources identified.
Instructions: calculate measures, group themes, explain notable unresolved questions, propose follow-up, link findings.
Model strategy and agent: evaluate supported, approved configurations for accuracy, coverage, latency, and cost, and record the choice. The agent's role is bounded to preparing reports for maintainer review.
Tools and permissions: scoped issue retrieval and guidance, a supported output, only required access, and no unrelated edits or assignments.
Outputs: a report issue with the period, measures, themes, unresolved questions, recommendations, limitations, and links.
Validation: required sections, date selection, counts, source support, and authority boundaries.
Escalation and failure handling: refer conflicts to the named owner. Stop on mandatory-source failure, report denied access, limit retries, and check the destination before repeating uncertain publication.
Approval and completion: maintainers review recommendations before commitments. If publication needs prior approval, use an enforceable gate or a manual step. Completion means a validated report delivered, or an explicit failure or referral recorded.
Replace phrases like "named repository" with real values before implementation. A design draft can leave questions open. A live workflow must not rely on guessing.
Read GitHub's weekly report example as a business designer. It includes opened and closed counts, recurring themes, notable unresolved issues, and recommendations.
Counts need selection rules. Themes need interpretation. Recommendations need a clear line between observed concern and proposed next step.
Its declared issue-creation output posts the report in the repository. If you need a private draft reviewed before publication, copying the example unchanged won't meet it.
Local decisions are yours: what counts as notable, who reads it, how source failures are handled, and who accepts recommendations. Documentation shows a capability. Your specification makes it fit your process.
Turn quality criteria into test cases, each with an input, an expected behaviour, and evidence.
No issues in the period: report no matching activity, no invented themes. A description reports a problem without a confirmed cause: keep the distinction between report and diagnosis. Two approved references conflict: identify the conflict and refer it. Delivery might have succeeded before a timeout: check the destination before republishing.
Have a reviewer set the expected behaviour before running the tests. Otherwise a plausible answer shapes what everyone decides was acceptable.
For facts, verify what the linked source means, not just that a link exists. Reuse the same test set for model comparisons, and compare coverage, corrections, and review effort, not just writing style.
Passing sample tests supports a limited trial, not unrestricted adoption. Define repository, audience, duration, and allowed actions with the process owner, and say which outputs are still being evaluated.
Record who checks each result and what corrections they find, split into factual errors, missing coverage, formatting, and inappropriate recommendations. Capture review time as well as generation time.
Agree conditions to continue, revise, or stop. An unauthorised output should trigger immediate review, not wait for an average score.
On output: GitHub's report example creates an issue through a safe output, visible to the repository's audience. It isn't a private draft. Another design might save a file as an Actions artifact, but that needs an explicitly configured mechanism, and artifacts can expire. Confirm delivery from the resulting record, not the agent's say-so.
Validate ordinary, boundary, and failure cases: normal issues, an empty period, incomplete descriptions, conflicting guidance, an unavailable source, and a repeated run.
An empty period and a failed retrieval must produce different outcomes. One is a valid no-activity result. The other means coverage couldn't be established.
An agent checking its own draft isn't independent proof. Use repeatable checks for structure and counts, source comparison for facts, and humans where judgement or authority is needed.
Before handing over, ask a reviewer to explain what success, failure, approval, and completion look like. If their answers differ from yours, fix the spec first.
When you review the generated implementation, remember the authoring agent that builds the files isn't the same as the later scheduled run. Ask the implementer to trace each important requirement to the implementation or test evidence.
Where's the repository scope set? Which operation delivers output? How does a mandatory-source failure become visible?
If the configuration can't enforce a required approval boundary, revise it or reduce the scope. Don't quietly swap the requirement for a prompt that asks nicely.


