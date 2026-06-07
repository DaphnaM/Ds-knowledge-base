# AI Knowledge Base

A personal, Obsidian-style knowledge base for AI tools, repos, companies, and
concepts. Capture happens conversationally in Claude Code; consumption happens
in a single local web page with three views: an animated graph, a searchable
card list, and a scoped comparison table.

**Markdown is the source of truth. The web page is just a viewer.**

## Layout

```
.
├── entries/      one .md file per subject — the source of truth (Obsidian-compatible)
├── data.json     generated index (for the http.server workflow)
├── data.js       generated index as window.DATA (for double-click file:// use)
├── build.py      regenerates data.json + data.js from entries/
├── index.html    the viewer: graph + cards + comparison, self-contained
└── README.md     this file
```

## Viewing

Pick one:

- **Double-click `index.html`** — works directly because `build.py` writes
  `data.js` (`window.DATA = …`), which loads via `<script>` with no `fetch`.
- **Local server** (if you prefer): `python -m http.server` in this folder,
  then open <http://localhost:8000>.

The folder is also a valid **Obsidian vault** — open it in Obsidian and the
`entries/` markdown + `related` fields work natively.

## The entry format

Every subject is one markdown file in `entries/<slug>.md` with YAML frontmatter:

```yaml
---
name: v0                      # unique slug, matches the filename
type: tool                    # tool | company | repo | concept | service
tags: [design, frontend, ai-codegen]
related: [figma, cursor]      # names of other entries → solid graph edges
url: https://v0.dev
added: 2026-05-29             # ISO date
attributes:                   # free-form key/value → comparison-table columns
  pricing: freemium
  open_source: false
summary: AI UI generation from text prompts.
---

Longer research notes here — shown in the detail panel when clicked.
```

Field rules:
- **name** — unique slug, must match the filename.
- **type** — drives node color in the graph and the badge in cards.
- **tags** — drive filter chips, the comparison picker, and **faint** auto-edges
  between any two entries sharing a tag.
- **related** — drives **solid** explicit edges in the graph.
- **attributes** — keys become comparison-table columns. Reuse the same keys
  across tools within a tag so columns line up.
- **added** — ISO date; powers the "recently added" sort.

## The capture loop

When I say **"add &lt;url&gt; to my KB"**, Claude Code should:

1. **Research** the link (web search / fetch): what it is, who makes it,
   category, pricing, open-source or not, notable comparisons.
2. **Read existing** entry names in `entries/` to infer sensible `related`
   links and reuse existing `tags`.
3. **Choose** `type`, `tags`, and `attributes` — reusing attribute keys already
   common within the relevant tag so comparison columns line up.
4. **Write** `entries/<slug>.md` with full frontmatter + a short research body.
5. **Run** `python build.py` to regenerate `data.json` + `data.js`.
6. **Report** what was added and what it connected to.

**Bulk:** "add these 5 links" → repeat 1–4 for each, run `build.py` once at the end.

## Rebuilding the index

```
python build.py    # requires: pip install pyyaml
```

Reads every `entries/*.md`, parses frontmatter + body, writes `data.json` and
`data.js`. Warns on `related` names that don't point to a real entry.
