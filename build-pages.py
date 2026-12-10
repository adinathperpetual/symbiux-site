#!/usr/bin/env python3
"""Build a GitHub Pages copy of public/.

The site uses only relative asset paths, so the same files work at a domain
root or under a project sub-path (https://<user>.github.io/<repo>/).

Usage:  python3 build-pages.py [out_dir]      (default: dist/)
"""
import os, shutil, sys

here = os.path.dirname(os.path.abspath(__file__))
src = os.path.join(here, "public")
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, "dist")

shutil.rmtree(out, ignore_errors=True)
shutil.copytree(src, out)

# GitHub Pages: serve files as-is, and show the site for unknown URLs
open(os.path.join(out, ".nojekyll"), "w").close()
shutil.copy(os.path.join(out, "index.html"), os.path.join(out, "404.html"))
print("built", out)
