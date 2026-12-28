---
title: Course map
kicker: Every GH-700 objective, mapped
lede: The full skills-measured list for GH-700, with links to every chapter that teaches each objective.
control: 70
---

All **60 objectives** across the four domains are covered. This page is generated from `docs/topics.md` by `scripts/course_map.py`, which fails the build if any objective has no chapter. Weightings come from the official study guide; see [sources](sources.md).

<section class="domain" markdown>

## Use GitHub platform features (20–25%)

### Apply GitHub management best practices and policies

| Objective | Where to study it |
| --- | --- |
| Evaluate budget guardrails | [Ch 9: Allowances, compute and budget guardrails](chapters/09-allowances-compute-budgets.md), [Ch 10: Read and manage usage](chapters/10-read-and-manage-usage.md), [Ch 29: Cost per accepted outcome](chapters/29-cost-per-outcome.md), [Ch 36: Agentic Workflows usage and billing](chapters/36-aw-usage-and-billing.md) |
| Evaluate token usage | [Ch 8: Tokens and AI credits](chapters/08-tokens-and-credits.md), [Ch 9: Allowances, compute and budget guardrails](chapters/09-allowances-compute-budgets.md), [Ch 10: Read and manage usage](chapters/10-read-and-manage-usage.md) |
| Adhere to organizational standards | [Ch 12: Least privilege, secrets and governance](chapters/12-least-privilege.md), [Ch 15: The accountable operating checklist](chapters/15-operating-checklist.md) |
| Understand considerations for secrets management | [Ch 12: Least privilege, secrets and governance](chapters/12-least-privilege.md), [Ch 37: Bill the organisation, not a personal token](chapters/37-organization-billing.md) |
| Evaluate governance, privacy, usage, and risk controls | [Ch 12: Least privilege, secrets and governance](chapters/12-least-privilege.md), [Ch 37: Bill the organisation, not a personal token](chapters/37-organization-billing.md) |
| Apply Responsible AI principles | [Ch 15: The accountable operating checklist](chapters/15-operating-checklist.md) |
| Recommend branch strategies and policies | [Ch 23: Version workflows and recover safely](chapters/23-version-and-recover.md) |
| Identify how different models affect model output and explainability | [Ch 11: Choose a model as an operating decision](chapters/11-choose-a-model.md) |
| Recognize considerations for choosing between models, including unique strengths of each mode | [Ch 4: Agents, models and custom agents](chapters/04-agents-and-models.md), [Ch 11: Choose a model as an operating decision](chapters/11-choose-a-model.md) |
| Identify the characteristics of skills, prompts, and instructions | [Ch 12: Least privilege, secrets and governance](chapters/12-least-privilege.md) |
| Recommend when to use Model Context Protocol (MCP) servers | [Ch 12: Least privilege, secrets and governance](chapters/12-least-privilege.md) |

### Plan and manage work

| Objective | Where to study it |
| --- | --- |
| Create projects, including selecting an appropriate template | [Ch 6: Close the loop in GitHub](chapters/06-close-the-loop.md) |
| Manage and customize views, including columns, automation, and custom fields | [Ch 6: Close the loop in GitHub](chapters/06-close-the-loop.md) |
| Configure access to GitHub projects | [Ch 6: Close the loop in GitHub](chapters/06-close-the-loop.md) |
| Manage issues, including creating, assigning, linking, and tagging | [Ch 6: Close the loop in GitHub](chapters/06-close-the-loop.md) |
| Utilize the GitHub platform for collaboration | [Ch 2: Choose the working surface](chapters/02-working-surface.md), [Ch 6: Close the loop in GitHub](chapters/06-close-the-loop.md), [Ch 23: Version workflows and recover safely](chapters/23-version-and-recover.md) |

### Track and capture work

| Objective | Where to study it |
| --- | --- |
| Create pull requests | [Ch 6: Close the loop in GitHub](chapters/06-close-the-loop.md) |
| Assign pull requests | [Ch 6: Close the loop in GitHub](chapters/06-close-the-loop.md) |
| Link pull requests | [Ch 6: Close the loop in GitHub](chapters/06-close-the-loop.md) |
| Link project items | [Ch 6: Close the loop in GitHub](chapters/06-close-the-loop.md) |
| Create and update wikis | [Ch 6: Close the loop in GitHub](chapters/06-close-the-loop.md) |

</section>

<section class="domain" markdown>

## Enhance productivity by using GitHub Copilot (20–25%)

### Chat with GitHub Copilot

| Objective | Where to study it |
| --- | --- |
| Choose an appropriate model for business purpose or task | [Ch 11: Choose a model as an operating decision](chapters/11-choose-a-model.md) |
| Manage sessions, including starting, resuming, renaming, pinning, and archiving | [Ch 2: Choose the working surface](chapters/02-working-surface.md) |
| Select an agent | [Ch 4: Agents, models and custom agents](chapters/04-agents-and-models.md) |
| Use @ mentions to attach content including tools, files, and issues | [Ch 5: Context, chat and reliable prompts](chapters/05-context-and-chat.md) |
| Use slash commands, including /explain, /fix, /tests, /doc, /clear, /delete, and /chronicle | [Ch 5: Context, chat and reliable prompts](chapters/05-context-and-chat.md) |

### Write instructions and prompts that produce reliable outputs

| Objective | Where to study it |
| --- | --- |
| Define information to be included in the response, such as sentiment, coherence, and creativity | [Ch 5: Context, chat and reliable prompts](chapters/05-context-and-chat.md) |
| Define the data to be acted on and input variables | [Ch 5: Context, chat and reliable prompts](chapters/05-context-and-chat.md) |
| Specify structure of the response, such as table format or maximum length | [Ch 5: Context, chat and reliable prompts](chapters/05-context-and-chat.md) |
| Revert changes by using checkpoints | [Ch 3: Balancing control and autonomy](chapters/03-control-and-autonomy.md) |

### Create and manage custom agents

| Objective | Where to study it |
| --- | --- |
| Create a custom agent by adding web search to instructions or prompts | [Ch 4: Agents, models and custom agents](chapters/04-agents-and-models.md) |
| Save an agent to a GitHub project | [Ch 4: Agents, models and custom agents](chapters/04-agents-and-models.md) |
| Implement agent guardrails | [Ch 4: Agents, models and custom agents](chapters/04-agents-and-models.md), [Ch 12: Least privilege, secrets and governance](chapters/12-least-privilege.md), [Ch 35: Security guardrails in Agentic Workflows](chapters/35-security-guardrails.md) |
| Review custom agent activities | [Ch 4: Agents, models and custom agents](chapters/04-agents-and-models.md), [Ch 27: Inspect run evidence and steer live runs](chapters/27-inspect-run-evidence.md) |

</section>

<section class="domain" markdown>

## Design and implement agentic workflows and automations (25–30%)

### Design agentic workflows and automations

| Objective | Where to study it |
| --- | --- |
| Identify use cases that can be optimized by agentic workflows or automations | [Ch 16: From business intent to agentic workflows](chapters/16-business-intent.md), [Ch 17: Choose the right automation problem](chapters/17-right-automation-problem.md), [Ch 21: Five practical agentic workflow use cases](chapters/21-practical-use-cases.md), [Ch 32: Meet GitHub Agentic Workflows](chapters/32-agentic-workflows-intro.md), [Ch 33: Traditional, agentic, and Copilot Automations](chapters/33-traditional-vs-agentic.md) |
| Decompose use cases into processes and tasks | [Ch 18: Map the business process](chapters/18-map-the-process.md) |
| Specify decision-making criteria | [Ch 17: Choose the right automation problem](chapters/17-right-automation-problem.md), [Ch 19: Decision rights and approval pathways](chapters/19-decision-rights.md) |
| Align agentic workflows with common design patterns | [Ch 20: Workflow patterns and exit conditions](chapters/20-workflow-patterns.md), [Ch 21: Five practical agentic workflow use cases](chapters/21-practical-use-cases.md) |

### Implement agentic workflows

| Objective | Where to study it |
| --- | --- |
| Create agentic workflow files | [Ch 32: Meet GitHub Agentic Workflows](chapters/32-agentic-workflows-intro.md), [Ch 34: Anatomy of an agentic workflow](chapters/34-anatomy-of-a-workflow.md) |
| Configure workflow, schedule, permissions, and output | [Ch 34: Anatomy of an agentic workflow](chapters/34-anatomy-of-a-workflow.md) |
| Configure folder structure for an agentic workflow | [Ch 34: Anatomy of an agentic workflow](chapters/34-anatomy-of-a-workflow.md) |
| Create agentic workflow instructions | [Ch 22: Write the workflow specification](chapters/22-workflow-specification.md) |
| Configure self-critique loops | [Ch 22: Write the workflow specification](chapters/22-workflow-specification.md) |

### Implement automations

| Objective | Where to study it |
| --- | --- |
| Select and configure triggers | [Ch 33: Traditional, agentic, and Copilot Automations](chapters/33-traditional-vs-agentic.md) |
| Configure prompts and models | [Ch 33: Traditional, agentic, and Copilot Automations](chapters/33-traditional-vs-agentic.md) |
| Select and configure tools within automations | [Ch 33: Traditional, agentic, and Copilot Automations](chapters/33-traditional-vs-agentic.md) |

### Integrate skills and MCP servers

| Objective | Where to study it |
| --- | --- |
| Install external skills | [Ch 22: Write the workflow specification](chapters/22-workflow-specification.md) |
| Create custom skills | [Ch 22: Write the workflow specification](chapters/22-workflow-specification.md) |
| Call skills | [Ch 22: Write the workflow specification](chapters/22-workflow-specification.md) |
| Connect agentic workflows to MCP servers to improve context | [Ch 34: Anatomy of an agentic workflow](chapters/34-anatomy-of-a-workflow.md) |

</section>

<section class="domain" markdown>

## Perform human-in-the-loop tasks for agentic workflows (20–25%)

### Design human review and validation practices

| Objective | Where to study it |
| --- | --- |
| Identify critical decision points where human judgment is required | [Ch 19: Decision rights and approval pathways](chapters/19-decision-rights.md) |
| Choose how the agent will perform work, including interactive, plan, and autopilot modes | [Ch 3: Balancing control and autonomy](chapters/03-control-and-autonomy.md) |
| Design and configure escalation paths based on tool usage | [Ch 12: Least privilege, secrets and governance](chapters/12-least-privilege.md), [Ch 13: Compare evidence before approving AI changes](chapters/13-compare-evidence.md), [Ch 19: Decision rights and approval pathways](chapters/19-decision-rights.md) |

### Interact with agentic workflows

| Objective | Where to study it |
| --- | --- |
| Respond to requests for interaction from agentic workflows, including approvals, rejections, or revisions | [Ch 13: Compare evidence before approving AI changes](chapters/13-compare-evidence.md), [Ch 35: Security guardrails in Agentic Workflows](chapters/35-security-guardrails.md) |
| Interact with an agentic workflow while it is running | [Ch 27: Inspect run evidence and steer live runs](chapters/27-inspect-run-evidence.md) |
| Interact with agentic workflows to resolve failures | [Ch 27: Inspect run evidence and steer live runs](chapters/27-inspect-run-evidence.md), [Ch 30: Improve systematically](chapters/30-improve-systematically.md) |
| Stop an agentic workflow that is running | [Ch 27: Inspect run evidence and steer live runs](chapters/27-inspect-run-evidence.md) |

### Supervise and monitor agentic workflows

| Objective | Where to study it |
| --- | --- |
| Ensure that agentic workflows meet requirements | [Ch 25: Prove agentic workflow value](chapters/25-prove-value.md), [Ch 26: Define value before automation](chapters/26-baseline-and-targets.md), [Ch 28: Measure operational quality](chapters/28-quality-scorecard.md), [Ch 29: Cost per accepted outcome](chapters/29-cost-per-outcome.md), [Ch 30: Improve systematically](chapters/30-improve-systematically.md) |
| Review agentic workflow outputs | [Ch 13: Compare evidence before approving AI changes](chapters/13-compare-evidence.md), [Ch 28: Measure operational quality](chapters/28-quality-scorecard.md) |
| Monitor agentic workflow runs | [Ch 27: Inspect run evidence and steer live runs](chapters/27-inspect-run-evidence.md), [Ch 36: Agentic Workflows usage and billing](chapters/36-aw-usage-and-billing.md) |

</section>
