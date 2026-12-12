---
title: Project records
section: Content
order: 4
summary: Linking projects to Kept records by id; description fallback, umbrella pages, drafts.
---

Projects and Kept records (the bullets) are linked **from the project side**, in `_project.md`, by the bullet's 6-char `id`. Kept stays the source of truth for the records themselves; the repo bullet files are a mirror and are overwritten on every `sync-bullets`, so never put links there.

The goal is a rich network under an economical surface: links are data, and almost none of them render prose.

## `records`

On any project, sub-project or umbrella, and in an essay's frontmatter (Kept, Until, Controlled Instability carry them):

```yaml
records:
  - id: "246808"            # quote all-digit ids
    relationship: contextual  # direct | contextual | adjacent
  - id: "24df7d"
    relationship: direct
    fallback: large           # optional: small | medium | large
```

- **direct** — the record describes this project.
- **contextual** — circumstances: a role scope, or a record spanning several projects (the showrooms record is contextual on each exhibition it names).
- **adjacent** — shares an institution, commission, collaborator or period.

Editorial relationships (shared material, method, interest) are not encoded yet; propose them for review rather than adding them here.

`build-projects` fails if an id names no bullet, or if an entry has more than one `fallback`.

## Description rule

1. The authored `description` is the page's prose. It always wins.
2. Only if it is empty, the record marked `fallback` supplies text at that size (nearest size if the record lacks it).
3. Neither → no description. That's fine.

Nothing else from Kept renders. Shorter descriptions are the aim, especially where a visitor has somewhere else to go.

## Umbrella pages — `page: true`

On an umbrella `_project.md` (one with a `projects:` map), `page: true` creates `/projects/<umbrella-slug>`: the umbrella's description (or its fallback record — usually the role scope), its date range, and one Work-style card per sub-project. The card image is the sub-project's `cover:` (a filename from that project), else its first ★ selected item, else the item that opens its page. Sub-project pages then link their client name to it, and on `/resume` any row whose record the umbrella lists (its role scope, usually) links its "where" cell to it. Data goes to `src/data/umbrellas.json`.

Umbrella descriptions were invisible before this (sub-projects don't inherit them).

## Umbrella selection — `selection`

By default an umbrella page lists its folder's sub-projects. An umbrella that represents a role rather than a folder (the studio) sets its own editorial cut instead:

```yaml
selection:
  - heading: Commissioned
    items: [aws, studio-dffpm, oppo-MWC-Barcelona]
  - heading: Self-initiated
    items: [NotTooClose, tools/kept-app/kept]   # project slugs or essay ids
```

Affiliation and selection are separate layers:

- **Affiliation** comes from records, not folders. An item belongs to the role when it carries any record of that role: a bullet with the same `company`, `role` and `date` as a record the umbrella lists. OPPO's keynote (in `work/oppo/`) and Kept (an essay in `tools/`) qualify; Paprika, sitting in `work/studio/` with no record, does not.
- **Selection** is the visible cut: which affiliated items show, in which sections, in which order. It's independent of Work/Practice `selected`.

`build-projects` fails if a selected item is unknown, listed twice or unaffiliated, and logs the affiliated items left out (`umbrella studio: affiliated, not selected — …`), so the cut can be reviewed against the network. Drafts in the selection show in dev only; unlisted and snapshot-only projects never show.

## Drafts — `draft: true`

Ready but unpublished. The page renders fully in dev (even with no images yet), 404s in production, and its items are kept out of the feeds (`build-manifest`). Not inherited: a draft umbrella page doesn't make its sub-projects drafts. Images only deploy once on Blob, so a draft can hold confidential work locally.

Inventory and open decisions: `docs/relationship-inventory.md`.
