# Next steps

After the shared-content work of 2026-12-12 (Kept `views`, record links,
umbrella pages, drafts, résumé/CV/All views). Everything below is optional
and can be done in any order; nothing is blocking.

Reference: `docs/relationship-inventory.md` (all matches and decisions),
`/wiki/project-records` and `/wiki/cv-bullets` (how it works),
`G:\My Drive\Claude Coding\Kept-Data\output\site-integration-notes.md`
(the Kept side).

## 1. Check what's live

- [ ] Look at `/resume`, `/resume?view=cv` and `/resume?view=all` on desktop
      and mobile: the views bar, the sticky header (fixed in 1350f08), and
      the role links.
- [ ] Look at the five umbrella pages: `/projects/herman-miller`, `/ionq`,
      `/verizon`, `/moma`, `/studio`. Card images are automatic; set a
      `cover:` filename on any sub-project whose card you'd rather choose,
      then `npm run build-data`, commit and push.

## 2. Decide

- [x] **Studio page contents.** The page now has its own `selection`
      (Commissioned / Self-initiated), drawn from items carrying the studio
      role's records rather than from `work/studio/`. Review the cut; the
      build logs what's affiliated but left out (Tillotson, Comma, Cup, A Pixel
      Monologue).
- [ ] **Studio affiliation of The Politic, Paprika, Miller-Atre.** They stay
      in `work/studio/` and on Work, but carry no studio record, so they
      can't be selected. Whether they belong to the role is a historical
      question; answer it in Kept, then link the record.
- [ ] **Smoke.** A self-initiated real-time project with no record. The role
      scope (`b060c6`) mentions "self-initiated projects in real-time
      engines"; link it contextually, or wait for a record of its own?
- [ ] **Footer "Résumé" link.** It now duplicates the Resume nav item.
      Remove it from `src/lib/site-links.ts`?
- [ ] **Product Marking.** Show its Kept Large text alongside the
      description? This would be the first case of extra record prose on a
      page, so it's still on hold.
- [ ] **Likely and uncertain matches** (◐ and ○ in the inventory). Accept or
      reject each; accepted ones take a few minutes to encode.

## 3. Write

- [ ] **Shorten descriptions where a visitor now has somewhere else to go.**
      The clearest case is Verizon 5G Campaigns: its description repeats the
      Verizon role text, which now lives on `/projects/verizon`.
- [ ] **Projects with no record** (inventory section 4): one by one, as you
      planned.
- [ ] **Parsons curriculum** → the draft page
      `/projects/parsons-interaction-studio` (dev only until ready).
- [ ] **An Article Group record**, to give the AWS page its proper context.

## 4. Kept housekeeping

Details in the Kept notes, section 9.

- [ ] Move the bullet files up out of `input\bullets\bullets\`, or keep
      passing `--src` to every sync.
- [ ] Quote the ids `867e26`, `838e33` and `099625` in their frontmatter.
- [ ] Set `order` on projects within each role (the studio group currently
      opens with the Marin Montessori Cookbook, by filename).
- [ ] Review `views` if the CV's Professional Practice feels long (ten
      studio projects carry `cv`).
- [ ] Reword the three early poster exhibitions to
      `**Title**, Venue, City, Year.`
- [ ] Check the Hagahi dates (title 2015–2020, `occurred` and site
      2015–2021).

## 5. Drafts waiting on something

| Draft | Waiting for |
|---|---|
| Google Boutique Retail Concept, Google XR Experience Space | Google taking the work forward; then add images, remove `draft` |
| Parsons Interaction Studio | Curriculum |
| Herman Miller Brand System, IonQ Illustrations, IonQ Product, MoMA Picasso Sculpture | Images |

Publishing a draft: remove `draft: true` from its entry in `_project.md`,
`npm run build-data`, commit, push.

## 6. Possible next phase

Not started; only when it feels right.

- **Project → record links.** A project page could link back to its résumé
  and CV entries, completing the two-way navigation the records support.
  Small.
- **Records on essays.** Perdido, Controlled Instability, Wonmin Park
  positioning, and Kept/Until can't carry `records` yet, because they're
  the writing collection, not `_project.md`. Small.
- **Associative structure** (brief §9): materials, methods, interests, the
  dérive. Deliberately deferred until the vocabulary comes out of your
  writing.

## Routine, for reference

- **Bullet change:** edit in Kept → `npm run sync-bullets -- --src=…`
  (dry run) → `--apply` → commit → push.
- **`_project.md` change:** edit → `npm run build-data` → commit
  `public/images/**/_project.md` and `src/data/` → push. Vercel only runs
  `astro build`.
- **Check that Kept and the site match:** a dry run reporting no
  adds, updates or deletes means they're identical.
