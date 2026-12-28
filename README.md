# GH700-PrepClass

A cinematic, accessible study site for the **GH-700: Enhancing Operational Efficiency with Agentic AI** exam
(credential: GitHub Certified: Agentic AI Business Professional).

Live site (after the Pages workflow is added): https://codess-aus.github.io/GH700-PrepClass/

## What is inside

| Path | Purpose |
| --- | --- |
| `docs/index.md` | The 14-act home story with a cold open, the cost simulator and pitch mode |
| `docs/chapters/` | 38 study chapters, one per slide image in `docs/assets/` |
| `docs/map.md` | Course map, generated from `docs/topics.md` (every exam objective mapped to a chapter) |
| `docs/workshop.md` | Facilitator guide: timings, prerequisites, exercises and cleanup |
| `docs/sources.md` | Sources, current-year updates and the "Last verified" date |
| `docs/speakernotes.md` | Presenter transcript (source content) |
| `theme/`, `docs/css/`, `docs/js/` | Custom MkDocs theme, design system, world canvas, sound engine and story engine |
| `scripts/course_map.py` | Builds the course map and fails if any objective is uncovered |
| `scripts/hooks.py` | MkDocs hook that keeps one H1 per page |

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

> Status: the workflow file still needs to be added by a maintainer before the live site exists.

To redeploy once it exists, push to `main` or run the workflow manually from the Actions tab (`workflow_dispatch`).

## Handy URL switches

- `?coldopen=5` freezes the cold open at 5 seconds (useful for screenshots).
- `#pitch` opens the home page ready for pitch mode.
