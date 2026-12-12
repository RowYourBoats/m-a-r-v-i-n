# Relationship inventory — bullets ↔ projects

Phase 2 of the shared-content work (2026-12-12). Nothing here is wired into
the site yet. This is the review list: accept, reject or correct each line,
and phase 3 encodes the accepted ones in `_project.md` by bullet id.

Source data: 63 bullets in `src/content/bullets/` (synced from Kept, 7a36d1e),
81 project slugs in `src/data/projects.json`, 6 essay/tool docs.

## Decisions so far (2026-12-12)

- Links live in `_project.md` by bullet id; Kept stays the record source.
  Implemented: see `src/content/wiki/project-records.md`.
- Description wins; a designated record (`fallback`) stands in only when the
  description is empty; no other Kept prose renders. Success = shorter
  descriptions.
- Role context: no repeated paragraph on sub-pages; the client name links to
  an umbrella page (`page: true`) carrying the role text and project list.
- A record spanning several projects is *contextual* on each (Marvin's
  convention, e.g. 246808 on the three exhibitions).
- c4a96d (IonQ production breadth) = IonQ context.
- Studio context applies to OPPO, not AWS (made inside Article Group's
  three-person team; an Article Group record would be its context).
- ad99f6 goes nowhere.
- `draft: true` for ready-but-unpublished pages: brand-system,
  ionq-illustrations, ionq-product, moma-picasso-sculpture now; Google
  (confidential) and Parsons (curriculum) are candidates.
- Dates: yale-thesis → 2015, uppercase-soul → 2014 (fixed). Ouroboros
  April 2026 is right; the PreCog bullet's "October 2025" is a Kept edit.
- Projects with no record: Marvin writes them one by one.

Phase 3 encoded (2026-12-12): every ● line in section 2. Umbrella pages
(all `draft: true` until Marvin publishes): herman-miller, ionq, verizon,
moma, studio. Single-project employers (DS+R, Pratt) have no umbrella page;
their résumé role rows link straight to the project page. DS+R's umbrella
description moved onto `dsr-competition-materials`. Parsons interaction
studio is a draft page (fallback: 97d713 Large) awaiting the curriculum.

Not encoded, for Marvin's later review: every ◐ and ○ line. Essays and tool
docs (Perdido, Controlled Instability, Wonmin Park positioning, Kept/Until)
can't carry `records` yet: that's the writing collection, not `_project.md`.

## Key

- **D** direct: the record describes this project.
- **C** contextual: a role/education record giving the circumstances.
- **A** adjacent: shares an institution, commission, collaborator or period.
- Confidence: ● certain · ◐ likely · ○ uncertain (needs you)
- Page status: `UNL` unlisted · `SNAP` snapshot-only · `NOPAGE` in the registry
  but no published images, so no page renders today.

Bullet ids are the 6-character `id`. Labels are Kept's `project` field or a
short paraphrase.

---

## 1. Assessment

What already supports this direction:

- **Stable ids on both sides.** Bullets have a 6-char `id`; projects have a
  registry `slug`. Linking id → slug needs no new identifiers.
- **Two levels already exist on the project side.** Umbrella `_project.md`
  files (herman-miller, ionq, verizon, moma, studio…) hold their sub-projects.
  The umbrella is the natural place for contextual links (role scope applies
  to every sub-project); the sub-project entry is the place for direct links.
- **Role-scope bullets already exist** for every employer (d3882b, c59be0,
  867e26, f76f04, aa9ee6, 081ca9, b060c6). These are the reusable company/role
  descriptions the brief asks for. No new record type is needed.
- **Size variants** (Small/Medium/Large) give each presentation context a
  length to choose from.

Limitations:

- **No umbrella pages.** `herman-miller`, `ionq` etc. are not routes; only
  sub-projects render. Contextual text therefore has to appear on
  sub-project pages, which makes repetition across siblings the main
  presentation risk (see decision 3).
- **Company is a free string** (`company: Herman Miller`). Fine for grouping
  today; adjacency by institution relies on exact spelling.
- **Project descriptions and bullets are mostly two versions of the same
  text** (section 5). The ownership question is the real editorial decision.
- **Kept's `project` field** (28 bullets) is descriptive ("IonQ Brand
  Rebuild"), useful as a hint, not a key. Only 2 match a site name exactly.

---

## 2. Inventory by project

### Herman Miller — context: d3882b (role scope) ●

| Project | Direct | Adjacent / notes |
|---|---|---|
| herman-miller-product-marking | 24df7d Product Marking ● | |
| herman-miller-better-world-report | 03adcc Better World Report ● | |
| herman-miller-merch | 8b5285 Employee Merchandise ● | project-only view |
| herman-miller-group | 7be4d0 Cross-Brand Asset Framework ● | |
| herman-miller-all-together-now | 246808 Showrooms & Exhibitions ● | named in text |
| herman-miller-for-you-everyone | 246808 ● | named in text |
| herman-miller-industrial-facility | 246808 ● | named in text (vinyl on acrylic) |
| herman-miller-cares | 3f9c21 Brand Moments ● | Ubiera + Dorsa named |
| herman-miller-hot-prospect | 3f9c21 ● | Sakdawisarak / WHY named |
| herman-miller-geiger-holiday-card | 3f9c21 ● | Charlotte Trounce named |
| herman-miller-brand-guidelines | 7be4d0 ◐ (photography standards) · d91fb7 ◐ (Picnic consolidated the guidelines) | |
| herman-miller-brand-system `NOPAGE` | d91fb7 Picnic ● | page has no images; d91fb7 may belong on brand-guidelines instead |
| herman-miller-ward-bennett | — | 3f9c21 mentions "exhibition photography by Nicholas Calcott" ○, which exhibition isn't stated |

Note: 246808 and 3f9c21 each serve three pages. That's the many-to-many case
working as intended. Each page should pick the one sentence that concerns it,
not the whole record (decision 4).

### IonQ — context: c59be0 (role scope) ●

| Project | Direct | Adjacent / notes |
|---|---|---|
| ionq-brand | eb326f Brand Rebuild ● | |
| ionq-brand-guidelines `UNL` | eb326f ● | |
| ionq-data-visualization | 6f5c8a Making Quantum Legible ● | |
| ionq-diagrams | 6f5c8a ◐ | "quantum network architectures" |
| ionq-expo | 7fa938 Events ● | |
| ionq-facade | eb326f ◐ | "office exterior paint" |
| ionq-deck | c4a96d ◐ (sales presentations) · 6f5c8a ○ (exec presentations) | |
| ionq-templates | c4a96d ◐ | "templates" |
| ionq-one-pagers | c4a96d ○ | "collateral… print": broad |
| ionq-zoom-backgrounds | c4a96d ○ | "backdrops": may or may not mean these |
| ionq-elevator-screen | — | no record |
| ionq-illustrations `NOPAGE` | c4a96d ◐ · eb326f ◐ | |
| ionq-product `NOPAGE` | eb326f ◐ (chip retouching) · 6f5c8a ◐ (3D renders) | |

c4a96d (Asset Design & Production) is a breadth record: it reads as a
second role description more than a project. It may work better as IonQ
context alongside c59be0 than as a direct link to small pages (decision 5).

### Verizon — context: 867e26 (role scope) ●

| Project | Direct | Adjacent / notes |
|---|---|---|
| verizon-chicago | 5e08ba New Store Concepts & 5G Flagship ● · f8f0c9 ◐ (motion-detected experience) | |
| verizon-discovery | 5e08ba ● | |
| verizon-future-of-retail `UNL` | 5e08ba ◐ | "Store of the Future" / Retail 3.0 |
| verizon-retail-3-sem `UNL` | 5e08ba ◐ | Retail 3.0 |
| verizon-digital-3 `UNL` | f8f0c9 Retail UI Systems ● | Digital 3.0 named |
| verizon-5G-home-vui | f8f0c9 ● · 7a1f5b Elevate Award ● | award attaches here |
| verizon-speedtest | f8f0c9 ◐ | "5G speed-test app" |
| verizon-5G-campaigns | a1c5e8 5G Retail Campaigns ● | |
| verizon-superbowl | — | 5G-home-vui description mentions the Super Bowl ○ |
| verizon-playlist-recommendation | ○ | a1c5e8 says "display playlists"; superficial, not linked |
| verizon-the-met, verizon-taking-stock, verizon-network-reliability | — | no record |

92d7f3 (Video & Motion, OTT spots for Disney+/YouTube TV/Stadia) has no
page (`work/verizon/ott-vui/` exists but is empty).

### DS+R — context: f76f04 ●

| dsr-competition-materials | 1ec194 ● | page has no description; the bullet fills that gap |
|---|---|---|

### MoMA — context: aa9ee6 ● (one line: "under Ingrid Chou")

| Project | Direct |
|---|---|
| moma-teens-program | 1580c8 ● |
| moma-marron-dossiers | 1580c8 ● |
| moma-picasso-sculpture `NOPAGE` | 1580c8 ● |

### Pratt — context: 081ca9 ●

| pratt-design-system | d83d35 ● |
|---|---|

### Studio (client work) — context: b060c6 (independent practice) ◐, see decision 6

| Project | Direct | Notes |
|---|---|---|
| studio-dffpm | 57be08 ● | |
| studio-gahi | e8b061 ● | |
| oppo-MWC-Barcelona | 0fd19e ● | lives under `work/oppo`, not `work/studio` |
| aws | e76494 ● | lives under `work/article-group` |
| studio-tillotson-associates | 20b5b2 ● | project-only view |
| studio-marin-montessori | 931a3e ● | |
| studio-miller-atre | — | no record, no description |
| studio-the-politic | — | no record, no description |
| studio-paprika | — | A: 8b57a6 Yale MFA ◐ (made during the MFA) |

### Practice and independent work (no employer context)

| Project | Direct | Adjacent / contextual |
|---|---|---|
| NotTooClose | f7a0a6 Gridshift ● · 0816d7 Real-Time Letterforms ● | |
| controlled-instability-studies | 0816d7 ● · b48e1f TU Delft talk ● | essay *Controlled Instability* |
| smoke-systems | — | A: 0816d7 ○ (same engines/period; bullet doesn't mention smoke) |
| ouroboros | 14348e PreCog ● | A: celestial-bodies |
| celestial-bodies | — | A: 14348e ● (same commission) |
| comma | 4bb0c9 Earlier Work ● | |
| Cup | 4bb0c9 ● | |
| a-pixel-monologue | 4bb0c9 ● | |
| wonmin-park-statements | bbb2cf ● | essay *Positioning Wonmin Park* |
| kabk-posters | — | C: 37b6ed KABK BFA ● · A: 616f4c Tolerance (The Hague, 2010) ○ |
| yale-posters, yale-riso | — | C: 8b57a6 Yale MFA ● |
| yale-thesis `UNL` | 72a17a PLOT ○ | C: 8b57a6 ●. Date conflict, see section 6 |
| yale-studio `UNL` | — | C: 8b57a6 ● |
| yale-uppercase-soul | — | C: 8b57a6 ○. Dated 2020, after the MFA |
| snu `SNAP` | — | C: 42a861 SNU exchange ● · A: 357b17, df5bfa, f1fefc (Seoul exhibitions 2012–13) ○ |
| ambiguous-form, ephemerality, mcgill-arch, my-life-is-good-book, one-offs, space `SNAP` | — | none |

### Essays and tools (doc pages, not registry projects)

| Doc | Direct |
|---|---|
| *Perdido Street Station: The Masticating City* | 322eb8 ● |
| *Controlled Instability: Real-time Systems* | b48e1f ● · 0816d7 ◐ |
| *Positioning Wonmin Park* | bbb2cf ● |
| Kept, Until | 31d43a Tools ● |
| Public Browsing | — |

### Teaching (folders exist, no images)

| parsons-interaction-studio `NOPAGE` | 97d713 ● | has project view and a rich description: ready for a doc page |
|---|---|---|
| nyu-typography-course `NOPAGE` | 6a6ed5 ● | résumé/CV only, one line |

---

## 3. Bullets with no project page

| Bullet | Views | Note |
|---|---|---|
| 60c686 IonQ Merch | project | no `ionq/merch` folder |
| 838e33 Google, Boutique Retail Concept | resume+cv+project | no folder. Confidential? |
| ab82bb Google, XR Experience Space | resume+cv+project | no folder. Confidential? |
| 31c77e Abstract Box | project | in development, no folder |
| 92d7f3 Verizon Video & Motion | resume+project | `ott-vui` folder empty |
| 6a5582 Yale TA (Art 005a) | resume+cv | not project-eligible: fine |
| 616f4c, 357b17, df5bfa, f1fefc early exhibitions | cv+project | could attach to kabk/snu ○ |
| ad99f6 "I work with drawing, printing, code…" | project | a statement, not a project: maybe Practice intro (decision 7) |

Skills (b997cd, 6103df, 83229b, e5837d) and education (6f34d9, 047dac,
099625) have no project role. That's expected.

---

## 4. Projects needing new records or writing

No record at all, so these only have their own description, if any. Listed
as opportunities, not tasks:

- **No record, no description:** studio-miller-atre, studio-the-politic,
  ambiguous-form, one-offs, yale-posters, yale-riso, yale-uppercase-soul,
  verizon-the-met, verizon-taking-stock, verizon-network-reliability,
  verizon-playlist-recommendation, verizon-superbowl, ionq-elevator-screen
  (has description), dsr-competition-materials (has record, no description).
- **Description only, no record:** herman-miller-ward-bennett, ephemerality,
  mcgill-arch, my-life-is-good-book, celestial-bodies, smoke-systems,
  ionq-elevator-screen. Fine for independent work (brief §6); a record
  matters only if you'd want them on the CV.
- **A record exists but says little about the decisions:** Verizon's smaller
  campaign pages; IonQ one-pagers/templates/zoom-backgrounds (only the
  breadth record c4a96d touches them).

---

## 5. Duplication: project description vs bullet

Most project descriptions are an earlier draft of the same text as the
bullet. The closest pairs:

| Project description | Bullet |
|---|---|
| verizon-5G-campaigns | **867e26 (role scope), nearly verbatim.** The campaigns page currently carries the *role* text; a1c5e8 is the actual campaign record. |
| pratt-design-system | d83d35 Small, nearly verbatim |
| studio-tillotson-associates | 20b5b2 |
| studio-marin-montessori | 931a3e |
| aws | e76494 |
| herman-miller-brand-system | d91fb7 |
| herman-miller-group | 7be4d0 |
| herman-miller-industrial-facility | 246808 (one sentence) |
| herman-miller-product-marking, -better-world-report | 24df7d, 03adcc (same idea, shorter) |
| moma-teens-program, moma-marron-dossiers | 1580c8 |
| ionq-brand, -data-visualization, -expo | eb326f, 6f5c8a, 7fa938 |
| studio-dffpm, studio-gahi, oppo-MWC-Barcelona | 57be08, e8b061, 0fd19e |
| NotTooClose, ouroboros, wonmin-park-statements | f7a0a6/0816d7, 14348e, bbb2cf |
| comma, Cup, a-pixel-monologue | 4bb0c9 Medium |

Some descriptions hold facts the bullet doesn't (Chicago's store-as-story
sequence, Industrial Facility at the NYC flagship, Gahi "trend-forward"), and
some bullets are much richer than the description (5e08ba, 246808, 03adcc).

---

## 6. Data issues found

- **ouroboros** dated `April 4, 2026`; the PreCog bullet 14348e says
  October 2025.
- **yale-thesis** dated 2013; PLOT (72a17a, Yale MFA thesis exhibition) is
  2015 and the MFA is 2015. Either the date or the match is wrong.
- **yale-uppercase-soul** dated 2020, filed under Yale.
- **herman-miller-brand-system, ionq-illustrations, ionq-product,
  moma-picasso-sculpture**: registry entries with descriptions but no
  images, so no page. Records pointing at them have nowhere to render.
- **OPPO and AWS** are studio work filed outside `work/studio/`, so an
  umbrella-level studio context wouldn't reach them automatically.

---

## 7. Decisions for you

Straightforward (I'd just do these in phase 3 unless you object):

- Encode every ● direct and contextual line above.
- Contextual = the umbrella's role-scope bullet, declared once on the
  umbrella `_project.md`, inherited by its sub-projects.
- Adjacent links are computed, not stored (shared umbrella/institution or
  shared commission), shown only where listed above.

Needs your judgment:

1. **Every ○ line.** Accept, reject or correct.
2. **Who owns the prose?** Where description ≈ bullet (section 5): (a) the
   bullet replaces the description, (b) the description stays as the page's
   framing and the bullet supplies detail, or (c) case by case. I'd lean (b)
   with the duplicates trimmed, but this is an editorial call.
3. **Context on sibling pages.** Show role scope on every Herman Miller page
   (13 pages, same paragraph), or only a Small one-liner with the Large
   version on one designated page?
4. **Shared records across pages** (246808, 3f9c21, 1580c8, 4bb0c9): show the
   whole record on each page, or one size variant, accepting some overlap?
5. **c4a96d (IonQ production breadth):** direct link to the small IonQ
   pages, or a second IonQ context record?
6. **Studio context (b060c6)** for client work only (dffpm, gahi, oppo, aws,
   tillotson, marin-montessori), and *not* for independent practice, per
   brief §6. Confirm, and confirm OPPO/AWS count as studio work.
7. **ad99f6** ("I work with drawing, printing, code and real-time systems…"):
   where does a statement like this live? Practice intro? Nowhere yet?
8. **Pages for orphan records:** IonQ merch, the two Google projects, Abstract
   Box, Parsons teaching. Any you want pages for, or confidential (Google)?
9. **The data issues in section 6.**
