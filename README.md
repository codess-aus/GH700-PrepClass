# GH700-PrepClass

A cinematic, accessible study site for the **GH-700: Enhancing Operational Efficiency with Agentic AI** exam
(credential: GitHub Certified: Agentic AI Business Professional).

Live site: https://codess-aus.github.io/GH700-PrepClass/

## What is inside

| Path | Purpose |
| --- | --- |
| `docs/index.md` | The 14-act home story with a cold open, the cost simulator and pitch mode |
| `docs/chapters/` | 38 study chapters, one per slide image in `docs/assets/` |
| `docs/map.md` | Course map, generated from `docs/topics.md` (every exam objective mapped to a chapter) |
| `docs/workshop.md` | Attendee learning path, prerequisites, exercises and cleanup |
| `docs/resources.md` | Student learning resources |
| `docs/story-transcript.md` | Accessible transcript of the home story |
| `docs/speakernotes.md` | Full teaching transcript, published in the text edition |
| `theme/`, `docs/css/`, `docs/js/` | Custom MkDocs theme, design system, world canvas, sound engine and story engine |
| `scripts/course_map.py` | Builds the course map and fails if any objective is uncovered |
| `scripts/hooks.py` | Generates the transcript and text-only pages from the same course sources |

Select **Text-only version** in the opening screen to open the full course on
one page, or use the site header to switch the current page to text. The
continuous edition at `/GH700-PrepClass/text/` includes the story, all 38
chapters, the learning path, resources, and pitch and teaching transcripts.
Use **Read aloud** for optional browser narration, starting at any section.
The complete text works without JavaScript or audio.

## Build locally

```bash
python -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt
python scripts/course_map.py --check   # fails if an exam objective has no chapter
mkdocs build --strict                  # output goes to site/
mkdocs serve                           # preview at http://127.0.0.1:8000/GH700-PrepClass/
```

## Publishing

Publishing uses a repository-owned GitHub Actions workflow at `.github/workflows/pages.yml` that runs
`python scripts/course_map.py --check` and `mkdocs build --strict`, uploads `site/` with
`actions/upload-pages-artifact`, and deploys with `actions/deploy-pages` (main pushes and manual runs only;
pull requests build only). Settings > Pages > Source must be **GitHub Actions**.

To redeploy, push to `main` or run the workflow manually from the Actions tab (`workflow_dispatch`).

## Handy URL switches

- `?coldopen=5` freezes the cold open at 5 seconds (useful for screenshots).
- `#pitch` opens the home page ready for pitch mode.

## Sources and 2026 updates

The course draws on the five [Microsoft Learn modules](docs/resources.md), the
[GH-700 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-700),
the [credential page](https://learn.microsoft.com/en-us/credentials/certifications/agentic-ai-business-professional/),
and [GitHub Docs and gh-aw references](docs/resources.md). The objective list used by
the course map is maintained in `docs/topics.md`. The 37-slide transcript does
not cover every objective; the additional references support the other topics.

| Date | Update | Source | Status |
| --- | --- | --- | --- |
| 1 June 2026 | Usage-based AI credit billing replaced premium request units | [GitHub Changelog](https://github.blog/changelog/2026-06-01-updates-to-github-copilot-billing-and-plans/) | Generally available |
| 2 June 2026 | GitHub Copilot app announced | [GitHub Blog](https://github.blog/news-insights/product-news/github-copilot-app-the-agent-native-desktop-experience/) | Announced as a technical preview; check current status |
| 28 October 2026 | GitHub Agentic Workflows generally available | [GitHub Changelog](https://github.blog/changelog/2026-10-28-github-agentic-workflows-generally-available/) | Generally available |
| 28 October 2026 | New Copilot in the cloud experience for paid plans | [GitHub Docs](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github) | Available on paid plans |
| 28–29 October 2026 | GitHub Universe 2026 | [Universe 2026 changelog label](https://github.blog/changelog/label/universe26/) | Event completed |

Last verified: **2026-12-28**. Microsoft Build and Ignite announcements were
outside the documentation sources approved for that verification. The current
GitHub.com pin control, a dedicated gh-aw self-critique setting and the VS Code
checkpoints page could not be confirmed. Workshop commands were not executed
while building the site because they require authenticated accounts and paid
plans. Example prices, model names and trial results are illustrative.
