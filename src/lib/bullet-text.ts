// Reading prose out of a Kept record (a bullet in src/content/bullets/).
// Shared by /resume (the table) and project pages (description fallback), so
// both read the Small / Medium / Large sections the same way.

export type Size = "small" | "medium" | "large";
export type ParsedBody = { sized: Record<Size, string[]>; flat: string };

/**
 * Split a bullet body into its `## Small` / `## Medium` / `## Large` sections.
 * Small and Medium are bullet lists (one string per item); Large is one block.
 * A body without size headings comes back as `flat`.
 */
export const parseBody = (body: string): ParsedBody => {
  const src = (body || "").trim();
  const sized: Record<Size, string[]> = { small: [], medium: [], large: [] };
  const re = /^##\s+(Small|Medium|Large)\s*$/gim;
  const markers: { size: Size; index: number; length: number }[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(src)) !== null) {
    markers.push({ size: m[1].toLowerCase() as Size, index: m.index, length: m[0].length });
  }
  if (markers.length === 0) return { sized, flat: src };
  for (let i = 0; i < markers.length; i++) {
    const start = markers[i].index + markers[i].length;
    const end = i + 1 < markers.length ? markers[i + 1].index : src.length;
    const content = src.slice(start, end).trim();
    if (!content) continue;
    if (markers[i].size === "large") {
      sized.large = [content];
    } else {
      sized[markers[i].size] = content
        .split(/\n\s*-\s+/)
        .map((s) => s.replace(/^-\s+/, "").trim())
        .filter(Boolean);
    }
  }
  return { sized, flat: "" };
};

// Some role-scope bullets open their Large body with a "Role scope" label —
// `**Role scope** —` (older) or `**Role scope:**` (current). Strip it at render
// time; idempotent for bullets without it.
export const stripRoleScopePrefix = (s: string) =>
  s.replace(/^\s*\*\*\s*Role scope\s*:?\s*\*\*\s*[—–:-]?\s*/i, "").trim();

const NEAREST: Record<Size, Size[]> = {
  small: ["small", "medium", "large"],
  medium: ["medium", "small", "large"],
  large: ["large", "medium", "small"],
};

/**
 * A record's text at a size, as paragraphs. Falls back to the nearest size the
 * record has, then to an unsized body. Empty array if the record has no text.
 */
export const recordText = (body: string, size: Size): string[] => {
  const { sized, flat } = parseBody(body);
  if (flat) return [stripRoleScopePrefix(flat)];
  for (const s of NEAREST[size]) {
    if (sized[s].length) return sized[s].map(stripRoleScopePrefix);
  }
  return [];
};

/**
 * A bullet's 6-char id. Read from the filename suffix (`…-867e26.md`), not the
 * frontmatter: YAML turns some hex ids into numbers (`867e26` → 8.67e+28,
 * `099625` → 99625) before the schema can see them. Frontmatter `id` is the
 * fallback for a file without the suffix.
 */
export const bulletIdOf = (entry: { id: string; data: { id?: unknown } }): string =>
  entry.id.match(/-([0-9a-f]{6})$/)?.[1] ?? String(entry.data.id ?? entry.id);
