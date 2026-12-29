"""MkDocs hooks for the GH-700 site.

- The page template already renders each page's <h1>, so any H1 inside the
  Markdown body is demoted to <h2> to keep a logical heading order.
- The story transcript uses the same text as the home page narration.
"""

import re
from html import escape
from html.parser import HTMLParser
from pathlib import Path

class StoryScenes(HTMLParser):
    """Collect the same scene text used by the home story's narration."""

    def __init__(self):
        super().__init__()
        self.scenes = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "section" and "act" in attrs.get("class", "").split():
            self.scenes.append((attrs["data-title"], attrs["data-script"]))


def on_page_markdown(markdown, page, config, files):
    if page.file.src_uri == "story-transcript.md":
        scenes = StoryScenes()
        scenes.feed((Path(config.docs_dir) / "index.md").read_text(encoding="utf-8"))
        for title, script in scenes.scenes:
            markdown += f"\n\n## {escape(title)}\n\n{escape(script)}\n"
    return markdown


def on_page_content(html, page, config, files):
    if page.is_homepage:
        return html
    html = re.sub(r"<h1(\b[^>]*)>", r"<h2\1>", html)
    return html.replace("</h1>", "</h2>")
