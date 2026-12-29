"""Build the story transcript and text-only pages from the course sources."""

import re
from html import escape
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit

from mkdocs.structure.files import File, InclusionLevel

TEXT_PREFIX = "text/"
TEACHING_NOTES = "speakernotes.md"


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
                    "<p><strong>Cost simulator in text:</strong> Choose a fictional model. "
                    "These are the prices in US dollars per million input and output tokens:</p>"
                    "<ul><li>Fast Model A: $0.10 input, $0.50 output.</li>"
                    "<li>Versatile Model B: $2 input, $10 output.</li>"
                    "<li>Reasoning Model D: $10 input, $50 output.</li></ul>"
                    "<p>Choose 1 to 20 turns, 1,000 to 100,000 new input tokens per turn "
                    "(in steps of 1,000), and 0 to 20,000 output tokens per turn "
                    "(in steps of 500). For each turn, add the new input and all earlier "
                    "inputs and outputs to get that turn's total input. Sum the inputs and "
                    "outputs across all turns. Multiply each total by its price per token, "
                    "add the costs, and multiply the dollar total by 100 for AI credits.</p>"
                    "<p>For Versatile Model B, "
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
    files.append(
        File.generated(
            config,
            TEXT_PREFIX + TEACHING_NOTES,
            content=(Path(config.docs_dir) / TEACHING_NOTES).read_text(encoding="utf-8"),
            inclusion=InclusionLevel.NOT_IN_NAV,
        )
    )


def on_page_markdown(markdown, page, config, files):
    source = page.file.src_uri.removeprefix(TEXT_PREFIX)
    if source != page.file.src_uri:
        page.meta["template"] = "text.html"
    if source == TEACHING_NOTES:
        page.meta["title"] = "Full teaching transcript"
        page.meta["lede"] = "The original 37-slide teaching script. Use the study chapters and their linked sources for current product details."
        # The source document's heading is replaced by the reader's heading.
        return markdown.partition("\n")[2]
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


class CourseHTML(HTMLParser):
    """Make standalone reader HTML safe to combine without breaking internal links."""

    def __init__(self, base, sections):
        super().__init__(convert_charrefs=False)
        self.base = base
        self.sections = sections
        self.section = sections[base]
        self.parts = []

    def handle_starttag(self, tag, attrs):
        self._tag(tag, attrs, ">")

    def handle_startendtag(self, tag, attrs):
        self._tag(tag, attrs, " />")

    def _tag(self, tag, attrs, end):
        self.parts.append(f"<{self._heading(tag)}")
        for name, value in attrs:
            if name == "id":
                value = f"{self.section}-{value}"
            elif name in {"aria-labelledby", "aria-describedby"}:
                value = " ".join(f"{self.section}-{token}" for token in value.split())
            elif name == "href":
                target = urlsplit(urljoin(self.base, value))
                if not target.scheme and not target.netloc and target.path in self.sections:
                    section = self.sections[target.path]
                    value = f"#{section}-{target.fragment}" if target.fragment else f"#{section}"
            self.parts.append(f' {name}="{escape(value)}"' if value is not None else f" {name}")
        self.parts.append(end)

    def _heading(self, tag):
        # Each standalone page gets an h2 in the continuous edition.
        return f"h{min(int(tag[1]) + 1, 6)}" if re.fullmatch(r"h[1-6]", tag) else tag

    def handle_endtag(self, tag):
        self.parts.append(f"</{self._heading(tag)}>")

    def handle_data(self, data):
        self.parts.append(data)

    def handle_entityref(self, name):
        self.parts.append(f"&{name};")

    def handle_charref(self, name):
        self.parts.append(f"&#{name};")


def on_page_context(context, page, config, nav):
    source = page.file.src_uri.removeprefix(TEXT_PREFIX)
    if source == page.file.src_uri:
        return
    originals = {item.file.src_uri: item for item in nav.pages}
    context["original_page"] = originals.get(source)
    if source != "index.md":
        return

    # MkDocs has already rendered each reader page, including its validated Markdown links.
    paths = ["index.md"]
    paths.extend(path for path in originals if path.startswith("chapters/"))
    paths.extend(path for path in originals if path != "index.md" and not path.startswith("chapters/"))
    paths.append(TEACHING_NOTES)
    reader_pages = {file.src_uri: file.page for file in context["pages"]}
    pages = [reader_pages[TEXT_PREFIX + path] for path in paths]
    urls = {"/" + item.url: "course-" + Path(path).stem for item, path in zip(pages, paths)}
    course = []
    for item in pages:
        parser = CourseHTML("/" + item.url, urls)
        parser.feed(item.content)
        parser.close()
        course.append((parser.section, item, "".join(parser.parts)))
    context["full_course"] = course
