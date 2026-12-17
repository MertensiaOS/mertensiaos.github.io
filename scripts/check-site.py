"""Check the static export and links to the OS revision used for the build."""

import os
import re
import subprocess
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.ids = set()
        self.links = set()
        self.feed(path.read_text(encoding="utf-8"))
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.add(attrs["id"])
        key = {"a": "href", "img": "src"}.get(tag)
        if key and attrs.get(key):
            self.links.add(attrs[key])


output = Path("out")
project = Path(os.environ.get("MERTENSIA_OS_PATH", "../MertensiaOS"))
# CI uses a sparse checkout. Git still knows about files outside docs and branding.
tracked = None
if (project / ".git").exists():
    tracked = set(subprocess.check_output(
        ["git", "-C", project, "ls-tree", "-r", "--name-only", "HEAD"],
        text=True,
    ).splitlines())

pages = {
    "/" + path.relative_to(output).as_posix().removesuffix("index.html"): Page(path)
    for path in output.rglob("index.html")
}
errors = []
for route in ("/", "/docs/"):
    if route not in pages:
        errors.append(f"Missing page {route}")

for route, page in pages.items():
    for link in sorted(page.links):
        url = urlsplit(urljoin(route, link))
        path = unquote(url.path)
        if url.hostname == "github.com":
            match = re.fullmatch(r"/MertensiaOS/MertensiaOS/(?:blob|edit)/main/(.+)", path)
            if match:
                file = match[1]
                exists = file in tracked if tracked is not None else (project / file).is_file()
                if not exists:
                    errors.append(f"{route} links to missing OS file {file}")
        elif not url.scheme and not url.netloc:
            if path in pages:
                if url.fragment and unquote(url.fragment) not in pages[path].ids:
                    errors.append(f"{route} links to missing heading {link}")
            elif not (output / path.lstrip("/")).is_file():
                errors.append(f"{route} links to missing page or asset {link}")

if errors:
    raise SystemExit("\n".join(errors))
print(f"Checked {len(pages)} pages and {sum(len(p.links) for p in pages.values())} link references.")
