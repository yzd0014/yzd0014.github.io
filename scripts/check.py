"""Check same-site targets before GitHub Pages publishes the generated HTML."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote
import sys

root = Path(sys.argv[1] if len(sys.argv) > 1 else "_site").resolve()
pages = sorted(root.rglob("*.html"))
errors = []
if not (root / "index.html").is_file():
    raise SystemExit("Missing homepage")


class Links(HTMLParser):
    def handle_starttag(self, tag, attrs):
        props = dict(attrs)
        for attr in ("href", "src", "data"):
            if attr not in props:
                continue
            ref = props[attr]
            if not ref:
                errors.append((page.name, "Empty " + attr))
                continue
            url = urlsplit(urljoin("https://yzd0014.github.io/" + page.relative_to(root).as_posix(), ref))
            if url.hostname != "yzd0014.github.io":
                continue
            file = root / unquote(url.path).lstrip("/")
            if file.is_dir():
                file = file / "index.html"
            if not file.is_file():
                errors.append((page.name, ref))


for page in pages:
    Links().feed(page.read_text("utf-8"))
for file in root.rglob("*.pdf"):
    if file.read_bytes()[:5] != b"%PDF-":
        errors.append((file.name, "Invalid PDF header"))
if errors:
    raise SystemExit(str(errors))
print(f"Checked local references on {len(pages)} pages.")
