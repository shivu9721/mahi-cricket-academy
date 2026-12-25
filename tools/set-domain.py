"""Usage (from the website root): python tools/set-domain.py https://www.yourdomain.com
Replaces the current site address (read from sitemap.xml) in all HTML, XML and TXT files."""
import re, sys, pathlib
new = sys.argv[1].rstrip("/")
old = re.search(r"<loc>(.*?)/?</loc>", pathlib.Path("sitemap.xml").read_text(encoding="utf8")).group(1)
for p in pathlib.Path(".").rglob("*"):
    if p.suffix in (".html", ".xml", ".txt"):
        t = p.read_bytes().decode("utf8")
        p.write_bytes(t.replace(old, new).encode("utf8"))
print("Site address changed from", old, "to", new)
