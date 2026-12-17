"""Check local links, IDs, CSP basics and required portfolio assets."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import re

ROOT = Path(__file__).resolve().parents[1]

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.links = []
        self.controls = []
        self.errors = []
        self.csp = ""
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            if a["id"] in self.ids:
                self.errors.append("Duplicate ID: " + a["id"])
            self.ids.add(a["id"])
        if a.get("http-equiv", "").lower() == "content-security-policy":
            self.csp = a.get("content", "")
        if any(k.startswith("on") or k == "style" for k in a):
            self.errors.append("Inline executable/style attribute: " + tag)
        if tag == "script" and "src" not in a and a.get("type") != "application/ld+json":
            self.errors.append("Unexpected inline script")
        if tag == "img" and "alt" not in a:
            self.errors.append("Missing image alt attribute")
        if a.get("target") == "_blank" and "noopener" not in a.get("rel", "").split():
            self.errors.append("Missing noopener")
        for key in ("href", "src"):
            if key in a:
                self.links.append(a[key])
        for key in ("aria-controls", "aria-labelledby", "aria-describedby"):
            self.controls.extend(a.get(key, "").split())

errors = []
for path in ROOT.glob("*.html"):
    source = path.read_text(encoding="utf-8")
    # Search Console verification is a plain-text token, not an HTML page.
    if re.fullmatch(r"google[0-9a-f]+\.html", path.name) and source.strip() == "google-site-verification: " + path.name:
        continue
    p = Page()
    p.feed(source)
    if "default-src 'none'" not in p.csp or "'unsafe-inline'" in p.csp:
        p.errors.append("Missing strict default-deny CSP")
    for link in p.links:
        u = urlsplit(link)
        if u.scheme or u.netloc:
            continue
        if not u.path and u.fragment and u.fragment not in p.ids:
            p.errors.append("Missing fragment: " + link)
        if u.path and not (path.parent / unquote(u.path.lstrip("/"))).exists():
            p.errors.append("Missing local resource: " + link)
    for ref in p.controls:
        if ref not in p.ids:
            p.errors.append("Missing ARIA reference: " + ref)
    errors.extend(f"{path.name}: {e}" for e in p.errors)

if errors:
    raise SystemExit("\n".join(errors))
print("Static portfolio checks passed.")
