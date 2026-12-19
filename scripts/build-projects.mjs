#!/usr/bin/env node
// Reads one _project.md per client folder under work/, practice/, tools/, teaching/.
// Each file may have a `projects:` map of sub-projects; each map entry
// becomes a project in projects.json, inheriting unspecified fields from the
// client umbrella.
//
// Structure:
//   public/images/{tier}/{client}/_project.md       ← umbrella
//     market: b2b | b2c | b2b2c | internal | personal
//     project_type: [retail, exhibition, event, ...]
//     sector: tech | telecom | furniture | ...
//     characteristic: [interactive, real-time, ...]
//     projects:
//       {sub-folder}:
//         name: ...
//         snapshot_only: false
//         image_tags: [...]         (auto-written by sync-image-tags.mjs)
//         lead_images: [...]        (hand-curated)
//
// A client with no `projects:` map is treated as a single project at the
// client folder level. The four facet fields above replace the old
// `portfolio_tags:` and split the namespace into project-context vs the
// per-image tags that live in image_catalogue.json.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { z } from "zod";
import { projectFrontmatterSchema } from "../src/lib/content-schema.mjs";

const require = createRequire(import.meta.url);
const yaml = require("js-yaml");

// Validate _project.md frontmatter against the shared shape (content-schema.mjs)
// — the same module the Astro `projects`/`writing` collections use, so the two
// can't drift. This replaces the old hand-rolled date_range guard: a number
// date_range (unquoted single year) is now one schema error among others, named
// with its file. The schema is strict: an unknown key (e.g. the `snapshot-only:`
// typo class) fails the build instead of being silently stripped. Most fields
// stay optional — strictness is about key names, not required content.
const projectSchema = projectFrontmatterSchema(z);
const fmErrors = [];
const isPlainObject = (v) => v != null && typeof v === "object" && !Array.isArray(v);
const validateFm = (data, label) => {
  if (!isPlainObject(data)) return; // non-object sub-entries are build-handled as-is
  const res = projectSchema.safeParse(data);
  if (res.success) return;
  for (const issue of res.error.issues) {
    fmErrors.push(`  ${label}: ${issue.path.join(".") || "(root)"} — ${issue.message}`);
  }
};

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const imagesDir = path.join(root, "public/images");
const projectsPath = path.join(root, "src/data/projects.json");
const schemaPath = path.join(root, "src/data/schema.json");
const cataloguePath = path.join(root, "public/images/image_catalogue.json");

const FACETS = ["market", "project_type", "sector", "characteristic"];
const asArray = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);

// Kept record links. Ids normalise to strings (an all-digit id parses as a
// YAML number). Every id must name a real bullet, and an entry may designate
// at most one fallback — checked after the fan-out, failing like fmErrors.
const bulletsDir = path.join(root, "src/content/bullets");
// id → role key (company | role | date): the records of one résumé role share
// all three. Read by regex, not YAML: an unquoted id like 867e26 would parse
// as a number.
const fmLine = (text, key) => (text.match(new RegExp(`^${key}:\\s*['"]?(.*?)['"]?\\s*$`, "m")) || [])[1] || "";
const bulletRole = new Map(
  fs.existsSync(bulletsDir)
    ? fs.readdirSync(bulletsDir)
        .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
        .map((f) => {
          const text = fs.readFileSync(path.join(bulletsDir, f), "utf8");
          const id = fmLine(text, "id");
          return id ? [id, [fmLine(text, "company"), fmLine(text, "role"), fmLine(text, "date")].join(" | ")] : null;
        })
        .filter(Boolean)
    : [],
);
const bulletIds = new Set(bulletRole.keys());
const recordErrors = [];
const normRecords = (records, label) => {
  const out = (records || []).map((r) => ({ ...r, id: String(r.id) }));
  for (const r of out) {
    if (!bulletIds.has(r.id)) recordErrors.push(`  ${label}: record ${r.id} — no bullet with this id`);
  }
  if (out.filter((r) => r.fallback).length > 1) recordErrors.push(`  ${label}: more than one fallback record`);
  return out;
};

function parseFrontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return { data: {}, body: "" };
  const data = yaml.load(match[1]) || {};
  const body = text.slice(match[0].length).trim();
  return { data, body };
}

// Placeholder projects (no images: confidential, unrealized, lost). Only
// emitted when set, so every other registry entry stays byte-identical.
// `selected` matters only here: it's the placeholder card's Selected pick
// (an image's pick lives in the catalogue, a video's on its entry).
const placeholderFields = (entry) =>
  entry.placeholder
    ? {
        placeholder: entry.placeholder,
        ...(entry.placeholder_ratio ? { placeholder_ratio: entry.placeholder_ratio } : {}),
        selected: entry.selected === true,
      }
    : {};

const TIERS = ["work", "practice", "tools", "teaching"];
const projects = {};
// Umbrellas that opt into their own page (`page: true`). Sub-projects are
// found through their `umbrella` field in projects.json; this holds only the
// umbrella's own fields.
const umbrellas = {};

for (const tier of TIERS) {
  const tierDir = path.join(imagesDir, tier);
  if (!fs.existsSync(tierDir)) continue;

  for (const clientEntry of fs.readdirSync(tierDir, { withFileTypes: true })) {
    if (!clientEntry.isDirectory()) continue;
    const clientDir = path.join(tierDir, clientEntry.name);
    const clientFile = path.join(clientDir, "_project.md");
    if (!fs.existsSync(clientFile)) continue;

    const { data: umbrella, body } = parseFrontmatter(fs.readFileSync(clientFile, "utf8"));
    validateFm(umbrella, `${tier}/${clientEntry.name}`);
    const umbrellaSlug = umbrella.slug || clientEntry.name;
    const umbrellaFolder = `${tier}/${clientEntry.name}`;
    const personalDefault = tier === "practice";

    const inherit = (entry, field, fallback) =>
      entry[field] !== undefined ? entry[field] : umbrella[field] !== undefined ? umbrella[field] : fallback;

    // Inherit project-level facets from umbrella onto sub-projects.
    // Singular fields (market, sector, role, scale) take the sub's value if
    // set, else umbrella's. Multi-value fields (project_type, characteristic)
    // likewise. role/scale plumbed for the future art-direction cross-logic
    // and recruiter-mode filtering (per the filter architecture directive).
    const facets = (entry) => ({
      market: entry.market || umbrella.market || null,
      project_type: asArray(entry.project_type ?? umbrella.project_type),
      sector: entry.sector || umbrella.sector || null,
      characteristic: asArray(entry.characteristic ?? umbrella.characteristic),
      role: entry.role || umbrella.role || null,
      scale: entry.scale || umbrella.scale || null,
    });

    if (umbrella.projects && Object.keys(umbrella.projects).length > 0) {
      // Umbrella + sub-projects: each sub becomes its own project record.
      // Umbrella itself is not a navigable project (no image folder of its own).
      for (const [subKey, subEntry] of Object.entries(umbrella.projects)) {
        validateFm(subEntry, `${tier}/${clientEntry.name} > ${subKey}`);
        const slug = subEntry.slug
          || (subKey === umbrellaSlug || subKey.startsWith(`${umbrellaSlug}-`)
                ? subKey
                : `${umbrellaSlug}-${subKey}`);
        projects[slug] = {
          name: subEntry.name || subKey,
          slug,
          client: inherit(subEntry, "client", clientEntry.name),
          aliases: inherit(subEntry, "aliases", []),
          date_range: inherit(subEntry, "date_range", ""),
          roles: inherit(subEntry, "roles", []),
          category: inherit(subEntry, "category", "experience"),
          image_folders: [`${umbrellaFolder}/${subKey}`],
          ...facets(subEntry),
          image_tags: subEntry.image_tags || [],
          lead_images: subEntry.lead_images || [],
          // Card image on the umbrella page: a filename from this project.
          cover: subEntry.cover || "",
          order: subEntry.order || [],
          personal: subEntry.personal ?? umbrella.personal ?? personalDefault,
          snapshot_only: subEntry.snapshot_only === true,
          chronological: subEntry.chronological === true || umbrella.chronological === true,
          unlisted: subEntry.unlisted === true || umbrella.unlisted === true,
          pinned: subEntry.pinned === true || umbrella.pinned === true,
          draft: subEntry.draft === true,
          ...placeholderFields(subEntry),
          description: subEntry.description || "",
          records: normRecords(subEntry.records, `${tier}/${clientEntry.name} > ${subKey}`),
          credits: subEntry.credits || umbrella.credits || [],
          videos: subEntry.videos || [],
          umbrella: umbrellaSlug,
        };
      }
      if (umbrella.page === true) {
        umbrellas[umbrellaSlug] = {
          name: umbrella.name || clientEntry.name,
          slug: umbrellaSlug,
          client: umbrella.client || clientEntry.name,
          date_range: umbrella.date_range || "",
          roles: umbrella.roles || [],
          tier,
          draft: umbrella.draft === true,
          description: umbrella.description || "",
          records: normRecords(umbrella.records, `${tier}/${clientEntry.name}`),
          // Raw here; resolved and checked against the role after the fan-out.
          selection: umbrella.selection || null,
        };
      } else {
        // Umbrella-level records with no page still validate.
        if (umbrella.records) normRecords(umbrella.records, `${tier}/${clientEntry.name}`);
        if (umbrella.selection) recordErrors.push(`  ${tier}/${clientEntry.name}: selection needs page: true`);
      }
    } else {
      // Simple project: the client folder is the project.
      if (umbrella.selection) recordErrors.push(`  ${tier}/${clientEntry.name}: selection is for umbrella pages only`);
      projects[umbrellaSlug] = {
        name: umbrella.name || clientEntry.name,
        slug: umbrellaSlug,
        client: umbrella.client || clientEntry.name,
        aliases: umbrella.aliases || [],
        date_range: umbrella.date_range || "",
        roles: umbrella.roles || [],
        category: umbrella.category || "experience",
        image_folders: [umbrellaFolder],
        ...facets(umbrella),
        image_tags: umbrella.image_tags || [],
        lead_images: umbrella.lead_images || [],
        cover: umbrella.cover || "",
        order: umbrella.order || [],
        personal: umbrella.personal ?? personalDefault,
        snapshot_only: umbrella.snapshot_only === true,
        chronological: umbrella.chronological === true,
        unlisted: umbrella.unlisted === true,
        pinned: umbrella.pinned === true,
        draft: umbrella.draft === true,
        ...placeholderFields(umbrella),
        description: umbrella.description || body || "",
        records: normRecords(umbrella.records, `${tier}/${clientEntry.name}`),
        credits: umbrella.credits || [],
        videos: umbrella.videos || [],
      };
    }
  }
}

// Fail loudly on any frontmatter that violates the shared schema (collected
// above), naming the file and field — instead of a cryptic stack trace later
// (e.g. a number date_range crashing `.split("-")` in build-manifest).
if (fmErrors.length) {
  console.error(`\n✖ ${fmErrors.length} _project.md frontmatter issue(s):`);
  console.error(fmErrors.join("\n"));
  process.exit(1);
}

for (const slug of Object.keys(umbrellas)) {
  if (projects[slug]) recordErrors.push(`  umbrella page "${slug}" collides with a project slug`);
}

// Essays (the `writing` collection: any non-underscore .md under
// public/images) may carry `records` too. Index them by collection id — the
// path without extension, as Astro's glob loader slugs it — validating ids
// like any project's.
const essayRecords = new Map();
const walkEssays = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith(".")) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walkEssays(full);
    else if (e.name.endsWith(".md") && !e.name.startsWith("_")) {
      const id = path.relative(imagesDir, full).replace(/\\/g, "/").replace(/\.md$/, "").toLowerCase().replace(/\s+/g, "-");
      const { data } = parseFrontmatter(fs.readFileSync(full, "utf8"));
      essayRecords.set(id, normRecords(data.records, id));
    }
  }
};
walkEssays(imagesDir);

// Umbrella selections. Affiliation and visibility stay separate: an item
// belongs to the role when it carries one of the role's records (any bullet
// sharing company, role and date with a record the umbrella lists), wherever
// its folder is; the selection is the editorial cut of those, in order. A
// sub-project with no such record (folder alone) can't be selected.
for (const u of Object.values(umbrellas)) {
  if (!u.selection) continue;
  const roleKeys = new Set(u.records.map((r) => bulletRole.get(r.id)).filter(Boolean));
  const ofRole = (records) => (records || []).some((r) => roleKeys.has(bulletRole.get(r.id)));
  const affiliated = [
    ...Object.values(projects).filter((p) => ofRole(p.records)).map((p) => p.slug),
    ...[...essayRecords].filter(([, recs]) => ofRole(recs)).map(([id]) => id),
  ];
  const seen = new Set();
  u.selection = u.selection.map((section) => ({
    heading: section.heading || "",
    items: section.items.map((ref) => {
      const kind = projects[ref] ? "project" : essayRecords.has(ref) ? "writing" : null;
      if (!kind) recordErrors.push(`  ${u.slug} selection: "${ref}" — no project slug or essay id`);
      else if (!affiliated.includes(ref))
        recordErrors.push(`  ${u.slug} selection: "${ref}" carries none of the role's records`);
      if (seen.has(ref)) recordErrors.push(`  ${u.slug} selection: "${ref}" listed twice`);
      seen.add(ref);
      return { kind, ref };
    }),
  }));
  const unselected = affiliated.filter((ref) => !seen.has(ref));
  if (unselected.length) console.log(`umbrella ${u.slug}: affiliated, not selected — ${unselected.join(", ")}`);
}
if (recordErrors.length) {
  console.error(`\n✖ ${recordErrors.length} record link issue(s):`);
  console.error(recordErrors.join("\n"));
  process.exit(1);
}

fs.writeFileSync(projectsPath, JSON.stringify(projects, null, 2) + "\n");
const umbrellasPath = path.join(root, "src/data/umbrellas.json");
fs.writeFileSync(umbrellasPath, JSON.stringify(umbrellas, null, 2) + "\n");
console.log(`umbrellas.json: ${Object.keys(umbrellas).length} umbrella page(s) →`, path.relative(root, umbrellasPath));
console.log(`projects.json: ${Object.keys(projects).length} projects →`, path.relative(root, projectsPath));

// Schema: filter buttons on /archive draw from one flat list (no grouping
// yet — see plan). Union the per-image catalogue tags with all distinct
// project-facet *values* so a single click can filter by either namespace.
const allTags = new Set();
const allClients = new Set();
for (const p of Object.values(projects)) {
  if (p.snapshot_only || p.draft) continue; // exclude from primary filter schema (drafts are unpublished)
  for (const f of FACETS) {
    for (const v of asArray(p[f])) if (v) allTags.add(v);
  }
  if (p.client && p.client !== "personal") allClients.add(p.client);
}

// The catalogue is required: without it the tag union silently collapses and a
// plausible-looking but gutted schema.json gets written with exit 0. It lives
// only on Marvin's machines (gitignored) — a fresh clone cannot run this build.
if (!fs.existsSync(cataloguePath)) {
  console.error(
    `schema: ${path.relative(root, cataloguePath)} not found — it is gitignored and lives only on the owner's machines; refusing to write a gutted schema.json.`,
  );
  process.exit(1);
}
try {
  const catalogue = JSON.parse(fs.readFileSync(cataloguePath, "utf8"));
  for (const entry of catalogue) {
    // Post-restructure: three orthogonal arrays + the single `medium` (folded
    // into the filterable tag union since 2026-06-17). Legacy `tags` still
    // honored so partially-migrated catalogues build cleanly.
    for (const t of entry.format || []) allTags.add(t);
    for (const t of entry.characteristics || []) allTags.add(t);
    for (const t of entry.content || []) allTags.add(t);
    for (const t of entry.tags || []) allTags.add(t);
    if (entry.medium) allTags.add(entry.medium);
  }
} catch (err) {
  console.error("schema: failed to read catalogue for tag union —", err.message);
  process.exit(1);
}

// schema.json is purely generated — a function of the catalogue + registry
// only. The hand-curated chip config (work_filters / practice_filters /
// pinned / mediums) lives in src/data/filters.json, which no build script
// writes; it used to round-trip through this file, which meant one rebuild
// against a bad read could destroy curation.
const schema = {
  tags: [...allTags].sort(),
  clients: [...allClients].sort(),
};
fs.writeFileSync(schemaPath, JSON.stringify(schema, null, 2) + "\n");
console.log(`schema.json: ${schema.tags.length} tags, ${schema.clients.length} clients →`, path.relative(root, schemaPath));
console.log(`##SUMMARY ${JSON.stringify({ step: "build-projects", projects: Object.keys(projects).length, tags: schema.tags.length, clients: schema.clients.length })}`);
