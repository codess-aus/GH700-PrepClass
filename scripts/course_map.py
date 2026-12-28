"""Build docs/map.md from the official skills list and fail if any objective is uncovered.

How it works:
1. Parse docs/topics.md (the GH-700 "skills measured" list kept in this repo).
   A line followed directly by another line (no blank line) is a sub-heading;
   lines ending in a percentage range are domain headings; everything else is an objective.
2. Read each chapter's YAML front matter "objectives" list.
3. Write docs/map.md linking every objective to the chapters that teach it.

Usage:
    python scripts/course_map.py          # regenerate docs/map.md
    python scripts/course_map.py --check  # exit 1 if map.md is stale or an objective is uncovered
"""

import re
import sys

import yaml
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
DOMAIN = re.compile(r"\(\d+–\d+%\)$")


def parse_topics():
    """Return [(domain, [(subheading, [objective, ...]), ...]), ...] in exam order."""
    lines = (DOCS / "topics.md").read_text(encoding="utf-8").splitlines()
    # Skip the "Skills at a glance" summary: start at the second time the first domain appears.
    domains = [i for i, l in enumerate(lines) if DOMAIN.search(l.strip())]
    first = lines[domains[0]].strip()
    start = next(i for i in domains[1:] if lines[i].strip() == first)
    out, sub = [], None
    for i in range(start, len(lines)):
        text = lines[i].strip()
        if not text:
            continue
        nxt = lines[i + 1].strip() if i + 1 < len(lines) else ""
        if DOMAIN.search(text):
            out.append((text, []))
        elif nxt:  # followed immediately by another line, so it's a sub-heading
            sub = (text, [])
            out[-1][1].append(sub)
        else:
            sub[1].append(text)
    return out


def parse_chapters():
    """Return {objective: [(number, title, filename), ...]} from chapter front matter."""
    found = {}
    for path in sorted((DOCS / "chapters").glob("*.md")):
        text = path.read_text(encoding="utf-8")
        front = text.split("---", 2)[1]
        title = re.search(r"^title:\s*\"?(.+?)\"?\s*$", front, re.M).group(1)
        block = re.search(r"^objectives:\n((?:\s+-.*\n)+)", front, re.M)
        for obj in re.findall(r"-\s+(.+)", block.group(1) if block else ""):
            found.setdefault(obj.strip(), []).append((path.stem[:2].lstrip("0"), title, path.name))
    return found


def render(topics, chapters):
    total = sum(len(objs) for _, subs in topics for _, objs in subs)
    md = [
        "---",
        "title: Course map",
        "kicker: Every GH-700 objective, mapped",
        "lede: The full skills-measured list for GH-700, with links to every chapter that teaches each objective.",
        "control: 70",
        "---",
        "",
        f"All **{total} objectives** across the four domains are covered. This page is generated from "
        "`docs/topics.md` by `scripts/course_map.py`, which fails the build if any objective has no chapter. "
        "Weightings come from the official study guide; see [sources](sources.md).",
        "",
    ]
    for domain, subs in topics:
        md += ['<section class="domain" markdown>', "", f"## {domain}", ""]
        for sub, objs in subs:
            md += [f"### {sub}", "", "| Objective | Where to study it |", "| --- | --- |"]
            for obj in objs:
                links = ", ".join(f"[Ch {n}: {t}](chapters/{f})" for n, t, f in chapters.get(obj, []))
                md.append(f"| {obj} | {links or '**Not yet covered**'} |")
            md.append("")
        md += ["</section>", ""]
    return "\n".join(md)


def bad_front_matter():
    """Return pages whose YAML front matter fails to parse (MkDocs would silently drop it)."""
    bad = []
    for md in sorted(DOCS.rglob("*.md")):
        m = re.match(r"---\n(.*?)\n---\n", md.read_text(encoding="utf-8"), re.S)
        try:
            if m:
                yaml.safe_load(m.group(1))
        except yaml.YAMLError:
            bad.append(str(md.relative_to(ROOT)))
    return bad


def main():
    bad = bad_front_matter()
    if bad:
        print("Invalid front matter:\n  " + "\n  ".join(bad))
        sys.exit(1)
    topics, chapters = parse_topics(), parse_chapters()
    missing = [o for _, subs in topics for _, objs in subs for o in objs if o not in chapters]
    if missing:
        print("Uncovered objectives:\n  " + "\n  ".join(missing))
        sys.exit(1)
    page = render(topics, chapters)
    target = DOCS / "map.md"
    if "--check" in sys.argv:
        if not target.exists() or target.read_text(encoding="utf-8") != page:
            print("docs/map.md is stale. Run: python scripts/course_map.py")
            sys.exit(1)
        print("Course map is current and every objective is covered.")
        return
    target.write_text(page, encoding="utf-8")
    print(f"Wrote {target.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
