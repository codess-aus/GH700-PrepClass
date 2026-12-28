"""MkDocs hooks for the GH-700 site.

- The page template already renders each page's <h1>, so any H1 inside the
  Markdown body (for example in speakernotes.md) is demoted to <h2> to keep
  one H1 per page and a logical heading order.
- Pages without front matter get a sensible kicker and lede for the hero.
"""

import re

DEFAULTS = {
    "speakernotes.md": {
        "kicker": "Presenter notes · all 37 slides",
        "lede": "The word-for-word teaching transcript behind this course. Use it with pitch mode, or read it as a study script.",
        "control": 70,
    },
}


def on_page_markdown(markdown, page, config, files):
    for key, value in DEFAULTS.get(page.file.src_uri, {}).items():
        page.meta.setdefault(key, value)
    return markdown


def on_page_content(html, page, config, files):
    if page.is_homepage:
        return html
    html = re.sub(r"<h1(\b[^>]*)>", r"<h2\1>", html)
    return html.replace("</h1>", "</h2>")
