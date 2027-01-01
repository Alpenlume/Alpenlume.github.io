#!/usr/bin/env python3
"""Moves the site's own addresses from alpenlume.github.io to alpenlumeapps.com.

Usage: python3 tools/site_domain.py [--check]
- Rewrites https://alpenlume.github.io... (the bare name shown as link text becomes alpenlumeapps.com) in the
  published pages and in the generator sources in Landing/Alpen.
- Adds a one-line redirect to every page, so a visitor who opens an old
  alpenlume.github.io address lands on the same page at alpenlumeapps.com.
  GitHub Pages keeps serving the same files (the WaveDJ sound catalogue and old links keep working).
- Leaves legal/meterlume* and the WaveDJ sound packs untouched.
"""
import os, re, subprocess, sys

NEW = "www.alpenlumeapps.com"
SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GEN = os.path.join(os.path.dirname(SITE), "Landing", "Alpen")
TEXT = (".html", ".xml", ".txt", ".js", ".css", ".json", ".webmanifest", ".md", ".py", ".svg")
SKIP = ("legal/meterlume", "wavedj/packs/", ".github/", ".cloudflare/", "tools/")
URL = re.compile(r"https?://alpenlume\.github\.io", re.I)
BARE = re.compile(r"(?<![/\w.@-])alpenlume\.github\.io", re.I)
MARK = "<!-- moved-to-alpenlumeapps -->"
HOP = (MARK + '<script>if(location.hostname==="alpenlume.github.io")location.replace("https://' + NEW +
       '"+location.pathname+location.search+location.hash)</script>')

def rewrite(path, rel, add_hop):
    with open(path, encoding="utf-8") as fh:
        old = fh.read()
    new = BARE.sub("alpenlumeapps.com", URL.sub("https://" + NEW, old))
    if add_hop and rel.endswith(".html") and MARK not in new and "<head>" in new:
        new = new.replace("<head>", "<head>\n" + HOP, 1)
    if new != old:
        if "--check" not in sys.argv:
            with open(path, "w", encoding="utf-8") as fh:
                fh.write(new)
        return 1
    return 0

changed = 0
for rel in subprocess.run(["git", "ls-files"], cwd=SITE, capture_output=True, text=True, check=True).stdout.split("\n"):
    if rel.endswith(TEXT) and not rel.startswith(SKIP):
        changed += rewrite(os.path.join(SITE, rel), rel, True)
gen = 0
if os.path.isdir(GEN):
    for root, dirs, names in os.walk(GEN):
        dirs[:] = [d for d in dirs if not d.startswith(("out", "NEW_SITE", "__pycache__", "."))]
        for n in names:
            if n.endswith(TEXT):
                p = os.path.join(root, n)
                gen += rewrite(p, os.path.relpath(p, GEN), False)
print(f"site files changed: {changed}, generator files changed: {gen}")
