---
name: add-to-kb
description: >-
  Capture a link into the Ds-knowledge-base: research it, tag it, infer related
  entries, write entries/<slug>.md, and rebuild the viewer index. Use whenever
  the user shares a URL to save, says "add <url> to my KB", "save this to my
  knowledge base", "add these links", or pastes one or more links to file away.
---

# Add to KB

Capture a link (or several) into the AI knowledge base at the repo root. Markdown
in `entries/` is the source of truth; `build.py` regenerates the viewer index.
Your job is to turn a raw URL into a well-connected entry.

## Before you start

Read `data.json` **once**. It's the built index of every entry and contains
every field you need to reuse existing conventions:

- existing **slugs** (the `name` of each entry) — your unique-slug namespace and
  valid `related` targets
- existing **tags** and **type** values already in use
- existing **attribute keys**, grouped naturally by tag/type

Do not `ls entries/` and do not open individual `entries/*.md` files for
discovery — `data.json` already has the same information in one read. Only open
a specific entry file if you need to inspect its prose body for some reason.

## The capture loop (per link)

1. **Research** the link with web search/fetch. Determine: what it is, who makes
   it, its category, pricing, open-source or not, hosting model, and what it's
   commonly compared to.
2. **Pick the type** — one of `tool | company | repo | concept | service`.
   (GitHub repo → `repo`; managed/hosted product → `service`; downloadable app
   or library → `tool`; an org → `company`; an idea/technique → `concept`.)
3. **Choose tags** — reuse existing tags wherever they fit; add new ones only
   when nothing existing applies. Tags drive filter chips, the comparison picker,
   and faint shared-tag edges in the graph.
4. **Infer `related`** — list the names of existing entries this one explicitly
   relates to (alternatives, competitors, parts of the same stack). These become
   solid graph edges. Only reference entries that exist.
5. **Choose attributes** — reuse the attribute *keys* already common within the
   relevant tag so comparison columns align (e.g. vector-db entries use
   `pricing / open_source / maker / hosting`; codegen tools use
   `pricing / open_source / maker / output`). Add keys sparingly.
6. **Write** `entries/<slug>.md` (see format below). `<slug>` must be a unique,
   lowercase, hyphenated name that matches the `name:` field.
7. After all links are filed, **rebuild** the index: `python build.py` from the
   repo root.
8. **Report** what was added, the tags/type chosen, and which existing entries it
   connected to (solid `related` edges + notable shared-tag edges).

**Bulk adds** ("add these 5 links"): do steps 1–6 for every link first, then run
`build.py` **once** at the end.

## Entry format

```yaml
---
name: <slug>                  # unique, lowercase-hyphenated, matches the filename
type: tool                    # tool | company | repo | concept | service
tags: [design, frontend, ai-codegen]
related: [figma, cursor]      # names of existing entries → solid graph edges
url: https://example.com
added: 2026-05-29             # ISO date — use today's date
attributes:                   # free-form key/value → comparison-table columns
  pricing: freemium
  open_source: false
  maker: Acme
summary: One-line description shown on the card.
---

A short research body (2–4 sentences) shown in the detail panel when the node
is clicked. Note what it competes with or pairs with.
```

## Rules & gotchas

- **Reuse over invent.** Matching existing tags and attribute keys is the whole
  point — it's what wires the graph and lines up the comparison table.
- **`related` must point to real entries.** `build.py` prints a warning for
  dangling references. If two new links in a bulk add relate to each other,
  reference them by their slugs (both files will exist before build).
- **`name` must equal the filename slug**, and be unique across `entries/`.
- **`added`** is an ISO date — use today's date.
- **Always run `python build.py`** after writing entries (needs `pyyaml`). It
  regenerates both `data.json` and `data.js`; the double-click viewer reads
  `data.js`, so skipping the build leaves the viewer stale.
- Keep bodies short — this is a fast-capture, consume-later system.
