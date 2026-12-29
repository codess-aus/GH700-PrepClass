"""Build the story transcript and text-only pages from the course sources."""

import re
from html import escape
from html.parser import HTMLParser

from mkdocs.structure.files import File, InclusionLevel

TEXT_PREFIX = "text/"


class StoryScenes(HTMLParser):
    """Keep the story copy and narration, without the cinematic UI."""

    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.scenes = []
        self.text = []
        self.scene = None
        self.skip_tag = None
        self.skip_depth = 0
        self.suggestion = ""

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "section" and "act" in attrs.get("class", "").split():
            self.scene = attrs
            self.scenes.append((attrs["data-title"], attrs["data-script"]))
            self.text.append(f'<section id="{escape(attrs["id"])}">\n')
            return
        if self.scene is None:
            return
        if self.skip_depth:
            if tag == self.skip_tag:
                self.skip_depth += 1
            return
        if tag in {"figure", "form", "svg"} or attrs.get("aria-hidden") == "true":
            self.skip_tag, self.skip_depth = tag, 1
            if attrs.get("id") == "cost-lab":
                self.text.append(
                    "<p><strong>Cost simulator in text:</strong> At the fictional rates of "
                    "US$2 per million input tokens and US$10 per million output tokens, "
                    "one turn with 10,000 input and 2,000 output tokens costs 4 AI credits "
                    "(US$0.04). Two turns with the same new input and output per turn cost "
                    "10.4 AI credits (US$0.104): the 32,000 total input tokens include "
                    "12,000 resent tokens from the first turn, and there are 4,000 output tokens. "
                    "This example ignores caching and is not a price quote.</p>\n"
                )
            return
        if tag == "span" and "data-suggest" in attrs:
            self.suggestion = attrs["data-suggest"]
        self.text.append(self.get_starttag_text())

    def handle_endtag(self, tag):
        if self.scene is None:
            return
        if self.skip_depth:
            if tag == self.skip_tag:
                self.skip_depth -= 1
            return
        if tag == "section":
            self.text.append(
                f'\n<p><strong>Narration:</strong> {escape(self.scene["data-script"])}</p>\n'
                f'<p><strong>Slide description:</strong> {escape(self.scene["data-alt"])}</p>\n'
            )
            self.scene = None
        if tag == "span" and self.suggestion:
            self.text.append(escape(self.suggestion))
            self.suggestion = ""
        self.text.append(f"</{tag}>")

    def handle_data(self, data):
        if self.scene is not None and not self.skip_depth:
            self.text.append(data)

    def handle_entityref(self, name):
        self.handle_data(f"&{name};")

    def handle_charref(self, name):
        self.handle_data(f"&#{name};")


def on_files(files, config):
    # Mirror the source paths so MkDocs resolves relative links within text mode.
    for source in files.documentation_pages():
        files.append(
            File.generated(
                config,
                TEXT_PREFIX + source.src_uri,
                content=source.content_string,
                inclusion=InclusionLevel.NOT_IN_NAV,
            )
        )


def on_page_markdown(markdown, page, config, files):
    source = page.file.src_uri.removeprefix(TEXT_PREFIX)
    if source != page.file.src_uri:
        page.meta["template"] = "text.html"
    if source == "story-transcript.md" or page.file.src_uri == "text/index.md":
        scenes = StoryScenes()
        scenes.feed(files.get_file_from_path("index.md").content_string)
        scenes.close()
        if source == "index.md":
            return "".join(scenes.text)
        for title, script in scenes.scenes:
            markdown += f"\n\n## {escape(title)}\n\n{escape(script)}\n"
    return markdown


def on_page_content(html, page, config, files):
    if page.is_homepage:
        return html
    # The templates already render the page's main heading.
    html = re.sub(r"<h1(\b[^>]*)>", r"<h2\1>", html)
    return html.replace("</h1>", "</h2>")


def on_page_context(context, page, config, nav):
    if page.file.src_uri.startswith(TEXT_PREFIX):
        source = page.file.src_uri.removeprefix(TEXT_PREFIX)
        context["original_page"] = next(item for item in nav.pages if item.file.src_uri == source)
