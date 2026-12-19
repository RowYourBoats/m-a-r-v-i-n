---
title: Content model
section: Content
order: 0
summary: The project registry, generated files, and bidirectional sync.
---

Four sources of content (see [Overview](/wiki/overview)), unified by the project registry.

## Project registry (`_project.md`)

Each image folder has a `_project.md` defining the project — the source of truth for project identity.

The corpus has two shapes. Everything else is a boolean modifier on one of these
(see [Modifier flags](#modifier-flags)).

### Template 1 — work umbrella with sub-projects

For client work under `work/`: one umbrella file, sub-projects in a `projects:` map.

```yaml
---
slug: example-agency
name: Example Agency
client: Example Agency
aliases:
  - ExampleCo               # name variants, to resolve mismatches between systems
date_range: 2020-2023
roles:
  - Senior Designer
market: b2b                 # b2b, b2c, b2b2c, internal, personal
project_type:               # zero or more — what kind of work it is
  - identity-system
  - retail
sector: fashion
characteristic: []          # interactive, real-time, generative, 3d, print
description: "Three-year run covering rebrand and retail rollout."
credits:
  - role: Design
    name: Marvin de Jong
projects:
  rebrand-2021:
    name: 2021 Rebrand
    description: >-
      Sub-project prose. Slug defaults to {client-slug}-{key}; override
      with slug: on the entry.
    project_type:           # overrides the umbrella facet; omit to inherit
      - identity-system
    image_tags: []          # auto-generated — don't hand-edit
    credits:
      - role: Design
        name: Marvin de Jong
    videos:
      - title: Launch Film
        url: https://player.vimeo.com/video/111111111
        video_mode: background   # "background" (default) or "ui" — see Video modes
        featured: true           # optional — surface on homepage hero feed
        content:                 # optional per-video content tags
          - motion-graphics
        characteristics:         # optional per-video characteristic tags
          - 3d
  milan-exhibition:
    name: Milan Exhibition
    snapshot_only: true     # in data, but no page of its own
---
```

### Template 2 — flat practice piece

For self-initiated work under `practice/`: no `projects:` map, `personal: true`.

```yaml
---
slug: example-solo
name: Example Solo Project
client: personal
aliases: []
date_range: "2024"          # always quoted, even single years — see gotcha below
market: personal
project_type: []
sector: personal
characteristic:
  - generative
personal: true              # routes to Practice
description: "Self-initiated exploration in generative typography."
credits:
  - role: Design
    name: Marvin de Jong
image_tags: []              # auto-generated — don't hand-edit
videos: []                  # same video shape as template 1, when present
---
```

Field notes:

- `slug` — canonical project key, used in URLs and the manifest. It may
  legitimately differ from the folder name (`practice/SNU/` → `snu`,
  `work/article-group/` → `aws`): slugs are canonical, folders are storage.
- `image_folders` — derived from where the `_project.md` lives; never written by hand.
- `market` / `project_type` / `sector` / `characteristic` — the four project-level facets for filtering and recruiter context. See [Tag taxonomy](/wiki/tag-taxonomy) for vocabularies. Sub-projects inherit from the umbrella unless they override.
- `image_tags` — auto-generated union of the folder's image tags; scripts own it.
- `videos` — Vimeo embeds, generated as video items; each can set `video_mode`, `featured`, and per-video `content` / `characteristics` tags. See [Editorial home & filmstrip](/wiki/editorial-home-and-filmstrip).
- `personal` — `true` routes to Practice; omit on work (defaults false).
- `lead_images` — optional list of filenames to flag `featured` in the manifest. Functional but currently unused; omit unless you need it.
- Omit empty boilerplate: `roles: []`, `videos: []`, `personal: false` add nothing.

### Modifier flags

Booleans on the umbrella (inherited by sub-projects) or on a single sub-project entry:

- `snapshot_only: true` — the project exists in data (filterable, searchable) but has no dedicated page; its URL redirects to the feed. Per-entry only, not inherited.
- `chronological: true` — order the folder's items by per-item date (`date_source`) instead of cluster-by-project. First user: `practice/snapshots/`.
- `unlisted: true` — items hidden from the Work/Practice/Tools feeds and `/projects/<slug>` gated by middleware (404 in prod).
- `pinned: true` — float the project's card to the top of its feed (see [feed sorting](/wiki/page-elements)).

Note the underscore in `snapshot_only` — the schema silently ignores unknown keys, so a typo like `snapshot-only:` fails without an error.

### Projects with no images — `placeholder:`

For work that's confidential, never got built, or whose documentation is lost: `placeholder: confidential | unrealized | lost`, on a simple project or a single sub-project entry (not inherited). The folder needs no images.

- `build-manifest` emits one placeholder item for it: a solid box in `--color-placeholder` (the text colour; soften it there) with the word centred in it in the background colour, lowercase, and in the caption: "Google Retail (confidential)". Its tags are the project's facets, so filter chips match it.
- `placeholder_ratio: 3:4` (any `W:H`) shapes the box like the missing work (a poster, a video, a square installation). Set it: a box shaped like the work looks chosen, a uniform one looks like a fallback. Default 4:3. Applies on Work, Practice and umbrella pages; the filmstrip takes its own `ratio`.
- Never pinned: `pinned:` on a placeholder project is ignored (the build says so), so a solid block never heads a feed.
- With a `description` (or a Kept `fallback` record), the card links to a page with the header, description, credits and related links, and no media.
- Without one, the manifest record gets `no_page`: the card is a plain `<div>`, the URL redirects to `/work`, and umbrella pages list it unlinked.
- Curation: it publishes only with a description or at least one project facet; the build logs any it hides.
- Selected cut: `selected: true` on the entry puts the card in Selected (images take their pick from the catalogue).
- `year` comes from the first year in `date_range`; with none, the card sorts last.
- Shared markup: `src/components/PlaceholderBox.astro`. On the home filmstrip it's an asset of its own (`type: placeholder`); see [Editorial home & filmstrip](/wiki/editorial-home-and-filmstrip).

A project can render its detail page from the markdown body instead of a media grid via `layout: doc` — see [Essays & tools](/wiki/essays-and-tools).

`_project.md` has two consumers: `build-projects.mjs` reads it for the registry (the umbrella → sub-project fan-out into `projects.json`), and a `projects` content collection (`src/lib/projects-loader.ts`) reads it to render doc bodies through Astro's markdown pipeline. Both validate the frontmatter against one shared schema fragment (`src/lib/content-schema.mjs`) — the same module the essay (`writing`) collection uses, so projects and essays carry the same field shape and can't drift. Essays are the lean end of that shape; projects add the facets/sub-project map above.

## Adding a new project

Create a folder in `public/images/`, add a `_project.md`, drop images in, then run `npm run ingest` (or `npm run build-data` if no new images to upload).

## One direction only

- Edit `_project.md` → `node scripts/build-projects.mjs` → regenerates `projects.json`.
- `projects.json` is generated output — never edit it by hand. There is no reverse path: the umbrella fan-out (31 files → 81 records) is lossy in reverse, so a write-back script cannot exist without destroying frontmatter and markdown bodies. (`scatter-projects.mjs` used to claim this role and was deleted for exactly that reason.)

## Frontmatter gotcha

Quote any title/description containing `:` `#` `[` `]` `{` `}`:

```yaml
title: "Perdido Street Station: Architectural Crevices"
```

Always quote `date_range`, even a single year — `date_range: "2026"`. Unquoted, YAML parses a bare year as a number and the build needs a string (it splits on `-` for ranges). The shared schema (`content-schema.mjs`) enforces this: `build-projects.mjs` fails loudly with the offending file and field named.
