// Shared bits for placeholder projects (no images: confidential, unrealized,
// lost). The box itself is silent; the word lives in the caption.

/** "Google Retail" + "confidential" → "Google Retail (confidential)". */
export function placeholderLabel(title: string, word?: string): string {
  return word ? `${title} (${word})` : title;
}

/** "16:9" → [16, 9]; anything missing or malformed → the 4:3 default. */
export function parseRatio(ratio?: string): [number, number] {
  const m = (ratio || "").match(/^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?)$/);
  return m ? [Number(m[1]), Number(m[2])] : [4, 3];
}
