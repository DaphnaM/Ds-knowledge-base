#!/usr/bin/env python3
"""Regenerate the viewer index from entries/*.md.

Writes both:
  - data.json  (for the `python -m http.server` workflow)
  - data.js    (window.DATA = ...; for frictionless double-click file:// use)

Usage: python build.py
Requires: pip install pyyaml
"""
import yaml
import json
import glob
import os
import sys
import datetime


def json_default(o):
    # PyYAML turns unquoted ISO dates into date/datetime objects
    if isinstance(o, (datetime.date, datetime.datetime)):
        return o.isoformat()
    raise TypeError(f"Object of type {o.__class__.__name__} is not JSON serializable")

ROOT = os.path.dirname(os.path.abspath(__file__))
ENTRIES_DIR = os.path.join(ROOT, "entries")


def parse_entry(path):
    raw = open(path, encoding="utf-8").read()
    if not raw.lstrip().startswith("---"):
        raise ValueError(f"{path}: missing frontmatter (no leading '---')")
    # frontmatter is between the first two '---' fences
    _, fm, body = raw.split("---", 2)
    meta = yaml.safe_load(fm) or {}
    meta["body"] = body.strip()
    return meta


def main():
    paths = sorted(glob.glob(os.path.join(ENTRIES_DIR, "*.md")))
    entries = []
    for path in paths:
        try:
            entries.append(parse_entry(path))
        except Exception as e:
            print(f"  ! skipped {os.path.basename(path)}: {e}", file=sys.stderr)

    # warn on dangling `related` references
    names = {e.get("name") for e in entries}
    for e in entries:
        for rel in e.get("related") or []:
            if rel not in names:
                print(
                    f"  ! warning: {e.get('name')} relates to unknown entry '{rel}'",
                    file=sys.stderr,
                )

    # presentation metadata: degree = how many other entries this one connects to
    # (explicit related, both directions, plus shared-tag neighbors). Used by the
    # viewer to size graph nodes without an extra runtime pass.
    related_pairs = set()
    for e in entries:
        for rel in e.get("related") or []:
            if rel in names:
                related_pairs.add(tuple(sorted([e["name"], rel])))
    by_name = {e["name"]: e for e in entries}
    neighbors = {n: set() for n in names}
    for a, b in related_pairs:
        neighbors[a].add(b)
        neighbors[b].add(a)
    for i, ea in enumerate(entries):
        ta = set(ea.get("tags") or [])
        if not ta:
            continue
        for eb in entries[i + 1:]:
            if ta & set(eb.get("tags") or []):
                neighbors[ea["name"]].add(eb["name"])
                neighbors[eb["name"]].add(ea["name"])
    for e in entries:
        e["degree"] = len(neighbors[e["name"]])
        e.setdefault("type", "other")

    payload = {"entries": entries}

    with open(os.path.join(ROOT, "data.json"), "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2, ensure_ascii=False, default=json_default)

    with open(os.path.join(ROOT, "data.js"), "w", encoding="utf-8") as f:
        f.write("window.DATA = ")
        json.dump(payload, f, indent=2, ensure_ascii=False, default=json_default)
        f.write(";\n")

    print(f"Indexed {len(entries)} entries -> data.json + data.js")


if __name__ == "__main__":
    main()
