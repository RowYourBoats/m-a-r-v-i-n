---
title: Filters
section: Frontend
order: 1
summary: Curated filter bars, label/matches, ?tag deep links.
---

The `/work` and `/practice` filter bars are curated, not derived from a tag union. The two sets live in `src/data/filters.json` under `work_filters` and `practice_filters`, each with `pinned` and `expanded` arrays.

## `label` / `matches`

Each entry is a `{ label, matches[] }` pair:

```json
{ "label": "spatial", "matches": ["exhibition", "installation", "retail"] }
```

`label` is the button text. `matches` is the list of underlying values that count as a hit — checked against each item's `data-tags`, which is only `item.tags` (the per-image axes: format, characteristics, content, medium). `item.project_tags` is intentionally not in this set — project-level facets like `retail` no longer leak into the per-item filter, so a motion video in a retail-themed project doesn't surface under `spatial`. (`project_tags` is still emitted on every item for a future page-assembler — "pull all items from `retail` projects.")

The separation lets one button cover several values: `spatial` matches exhibition OR installation OR retail; `editorial` matches editorial and publication-design. A `label` need not be a real tag value.

## Current sets

`src/data/filters.json` is the source of truth for both sets — don't trust prose listings of chip names, they go stale. It is hand-edited only: no build script writes it, so a rebuild can never destroy curation. (These sets used to round-trip through the generated `schema.json`; that hazard is gone.) To add or rename a filter, edit `filters.json` directly.

## Minimum-count threshold

The schema is a statement of intent; what renders is gated by real counts. At build time each page counts how many of its cards each chip would match (`src/lib/filter-counts.ts`, same match rule as the client JS) and skips chips under `MIN_FILTER_COUNT` (5). Practice counts both image items and essay cards. Dead chips — which would blank the grid when clicked — never render, and thin chips (e.g. `merch` on Work) reappear on their own once enough hidden work publishes. If fewer than 2 chips survive (and Selected isn't active), the whole filter bar is omitted. A `?tag=X` deep link to a hidden chip still filters via the synthetic-fallback path (both pages).

A chip can override the threshold with an optional `min` in its filters.json entry. Practice's `tools` chip (`matches: ["tool"]`) sets `min: 1`: there are only three or four tools, and `/tools` redirects to `/practice?tag=tools`, so the chip must render for that link to land on a pressed button. A chip with zero matches never renders, whatever its `min`.

Practice's `writing` chip (`matches: ["essay"]`) also sets `min: 1`, so it stays even though only a handful of cards (three essays, plus projects whose images carry `essay`) match it.

Order. By default each row is ordered automatically so chips that match mostly the same cards don't sit side by side (`spreadByOverlap` in `src/lib/filter-counts.ts`). A set with `"ordered": true` keeps its pinned row in the order listed instead. Practice uses it: moving-image, real-time, letter-form, writing, tools. Its expanded row (study, editorial, print, typography…) is still ordered automatically. Work has no `ordered` and stays automatic.

## Admin facet

`/admin/images` (dev only) has a "site filters" select that mirrors this system: for each row it derives which public chip(s) the image would light up (flat union of format/characteristics/content/medium against the curated `matches`), shows live counts per chip in the option labels, and offers `no chip (n)` to surface images invisible to every public filter. Read-only reflection — the facet never edits `filters.json`.

## Selected (editorial landing view)

Both feeds can land on a hand-picked cut instead of the full archive. The bar then reads `selected all | curated chips…` (the `|` is a non-clickable span, hidden in the mobile overlay).

- **Authoring:** per card, never per project. Images get `selected: true` in `image_catalogue.json` (the star toggle in `/admin/images`, which also works on a bulk selection; there's a "selected" checkbox in the toolbar to review picks). Videos get `selected: true` on their `videos:` entry in `_project.md`. Essays get `selected: true` in frontmatter. `build-manifest` passes `item.selected` through.
- **Mechanism:** pages append a reserved `selected` token to a card's `data-tags` (`cardTags()` in `src/lib/filter-counts.ts`). It never enters `item.tags`, so the taxonomy, the audit and `schema.json` don't see it.
- **Threshold:** Selected becomes the bare-URL default only when at least `MIN_FILTER_COUNT` (5) cards on that page are picked. Below that the page behaves as before: All by default, no Selected chip. Each page is decided on its own.
- **URLs:** bare `/work` shows Selected, `?tag=all` shows the full archive, and `?tag=<chip>` works as before. Curated chips filter the full archive, not just the cut. Unpicked cards are hidden at render time (`display: none`), so the landing view paints without a flash and doesn't fetch hidden images.
- **Coverage:** once anything is picked, `build-manifest` prints which projects have no picks per feed ("absent from the landing view"). It's informational only; leaving a project out is allowed.

The shared markup is `src/components/FilterBar.astro`; the shared client logic is `window.__portfolio.initFilters()` in `src/components/PortfolioPageScript.astro`.

## Behavior

- Clicks apply OR semantics: show items whose tags include any active match. State lives in `?tag=X` (via `history.replaceState`, so no history pollution), restored on back-navigation. The default button (Selected, or All when Selected isn't active) maps to the bare path.
- `?tag=X` deep-links: if `X` matches a filter button label, that button is activated; otherwise a synthetic single-value filter on `X` is applied.
- On mobile (≤680px), tapping "Filter" opens a fullscreen overlay; all chips (pinned + expanded) show at once — no "more" step there. The shared client helper is `src/components/PortfolioPageScript.astro` (`initFilters()`).

## Project-level facet vocabularies

Drawn from `schema.json`'s generated tag union via the projects' authored values; back the curated `matches` arrays:

- `market`: b2b, b2c, b2b2c, internal, personal
- `project_type`: retail, exhibition, event, campaign, internal-tools, editorial, keynote, installation, publication-design, teaching, writing
- `sector`: tech, telecom, furniture, fashion, cultural-institution, education, architecture, design-studio, quantum-computing, personal
- `characteristic`: interactive, real-time, generative
