---
title: Close the loop in GitHub
kicker: Chapter 6 · GitHub platform features
lede: If it only lives in the chat, it didn't happen. Turn agent output into issues, pull requests, Projects items and wiki pages that people can review and trust.
hero: close-the-loop-in-github
alt: "Slide titled Close the loop in GitHub: a chain from business request to issue, Copilot session, changes, pull request, human review and merged result, with durable artifacts, validation against acceptance criteria and a workshop readiness example."
domain: [Use GitHub platform features]
hue: 160
control: 75
objectives:
  - Create projects, including selecting an appropriate template
  - Manage and customize views, including columns, automation, and custom fields
  - Configure access to GitHub projects
  - Manage issues, including creating, assigning, linking, and tagging
  - Utilize the GitHub platform for collaboration
  - Create pull requests
  - Assign pull requests
  - Link pull requests
  - Link project items
  - Create and update wikis
sources:
  - title: "GitHub Docs: Quickstart for Projects"
    url: https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/quickstart-for-projects
  - title: "GitHub Docs: Managing access to your projects"
    url: https://docs.github.com/en/issues/planning-and-tracking-with-projects/managing-your-project/managing-access-to-your-projects
  - title: "GitHub Docs: About issues"
    url: https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/about-issues
  - title: "GitHub Docs: Linking a pull request to an issue"
    url: https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue
  - title: "GitHub Docs: Pull requests reference"
    url: https://docs.github.com/en/pull-requests/reference/pull-requests
  - title: "GitHub Docs: Adding or editing wiki pages"
    url: https://docs.github.com/en/communities/documenting-your-project-with-wikis/adding-or-editing-wiki-pages
  - title: "GitHub Docs: Changing access permissions for wikis"
    url: https://docs.github.com/en/communities/documenting-your-project-with-wikis/changing-access-permissions-for-wikis
---

## The big idea

Getting Copilot to finish the task is only half the job. The other half is making its output part of the team's work. GitHub's durable artifacts (issues, pull requests, documentation and Projects) make work visible, create a record and give people a chance to review.

> If it only lives in the chat, it didn't happen.

| Copilot produced… | It becomes… |
| --- | --- |
| A new requirement or follow-up | An **issue** |
| A code or content change | A **pull request** |
| A decision or explanation | **Documentation** or a **wiki** page |
| A status change | An update to a **Project** item |
| An open question | A new issue, assigned to the right owner |

**Traceability chain:** business request → issue → Copilot session → changes → pull request → review → merged result.

## GitHub Projects

**Create a project:** from your organisation or profile, open **Projects → New project**. Start from a **Table**, **Board** or **Roadmap** layout, or choose a **template** (built-in or one your organisation provides) that already has the views, fields and workflows you need. Name it and select **Create project**.

Choosing a template: a team planning sprints wants iterations and a board; a portfolio view wants a roadmap with dates; a feature intake process wants a table with status and priority fields. Pick the template closest to how the team already works.

**Views and customisation**

- **Layouts:** table (spreadsheet), board (columns grouped by a field such as Status) and roadmap (timeline by date or iteration).
- **Columns on a board** come from a single-select field such as Status; add options to add columns. Group, sort, filter and slice each view and save it.
- **Custom fields:** text, number, date, single select and **iteration**.
- **Automation:** built-in **workflows** can set Status when items are added, closed or merged, and auto-add items that match a filter. GitHub Actions and the API can automate more.

**Configure access:** in the project's **Settings → Manage access**, set the organisation **base role** and invite people or teams with **Read**, **Write** or **Admin**. Visibility (public or private) is set separately. Project access doesn't grant access to the repositories whose items appear in it.

**Link project items:** add issues and pull requests by pasting their URL or searching with `#` in the add-item row, or add an item from the issue or pull request sidebar under **Projects**. Draft items can be converted to issues later.

## Issues

- **Create:** from the **Issues** tab, or from a Project draft, a comment, or Copilot Chat. Include the problem, expected outcome, acceptance criteria, constraints, owner and timing.
- **Assign:** **Assignees** identify who is working on it. You can assign Copilot to start an agent session.
- **Link:** **sub-issues** build a hierarchy; mention `#123` to cross-reference; link pull requests in the **Development** sidebar.
- **Tag:** **labels**, **issue types** and **milestones** organise work. Labels are how many teams represent categories (see [chapter 20](20-workflow-patterns.md)).

## Pull requests

- **Create:** push a branch, then **Compare & pull request**. A pull request proposes merging a **head** branch into a **base** branch. Open it as a **draft** while work is in progress: drafts can't be merged, and code owners are requested when it's marked **Ready for review**.
- **Assign:** **Assignees** own getting it done; **Reviewers** are asked to review. These are different roles.
- **Link:** write a closing keyword such as `Fixes #123` in the description (when the pull request targets the default branch, merging closes the issue), or use the **Development** sidebar.
- **Add to a project** like any other item, so status updates automatically.

## Wikis

Each repository can have a wiki for long-lived documentation. Open **Wiki → New Page**, write content and an edit message, then **Save Page**; use **Edit** on existing pages. After the first page exists you can clone the wiki and edit locally. In public repositories only collaborators can edit by default; repository settings can allow any signed-in user to edit.

## Validate before you close

Don't ask "does it look reasonable?" Ask: does it solve the original problem, satisfy every required behaviour, avoid unrelated changes, include tests, state assumptions, and leave nothing unresolved? Copilot code review leaves a **Comment** review by default; an administrator can let Copilot approvals count, so keep review decisions and business acceptance clearly separate.

## Worked example: workshop readiness (no code)

Six regional workshops next month. **Ready** means: confirmed venue, assigned facilitator, approved materials. All three, or not ready. Sources: schedule, venue log, facilitator roster, materials tracker, existing issues, as of Thursday noon.

1. **Clarify** who needs the result, what ready means, which sources, and how to handle gaps ("Needs confirmation", never inferred from silence).
2. **Write the issue around the outcome**: 6 workshops × 3 requirements = 18 checkable assessments.
3. **Let Copilot draft the issue** without inventing rules, assigning work or creating issues yet.
4. **Orchestrate:** plan first; if the venue log says confirmed but the schedule says pending, show both and ask.
5. **Close the loop:** save the brief in the issue, the coordinator checks all 18 assessments, the manager approves owners and dates, then follow-up issues are created, linked and added to the Project.

An accurate account of unresolved blockers is a perfectly valid result.

## Try it (25 minutes)

1. Create a project from a template with a **Board** view. Add a single-select **Priority** field and an **Iteration** field.
2. Create an issue with acceptance criteria, label it, assign yourself, and add a sub-issue.
3. Create a branch and a draft pull request whose description says `Fixes #<issue>`. Add a reviewer and an assignee. Add it to the project.
4. Turn on the built-in workflow that sets Status to Done when an item is closed. Mark the pull request ready and merge it.
5. Create a wiki page "Decisions" recording why the change was made.
6. **Expected result:** the issue closes automatically, its project item moves to Done, and the wiki records the decision.
