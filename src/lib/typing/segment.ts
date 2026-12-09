const segmenter =
  typeof Intl !== "undefined" && "Segmenter" in Intl
    ? new Intl.Segmenter("en", { granularity: "grapheme" })
    : null;

/**
 * Split text into user-perceived characters. Intl.Segmenter handles combining
 * marks and emoji; Array.from is an explicit fallback for older engines.
 */
export function toGraphemes(text: string): string[] {
  const normalized = text.normalize("NFC");
  if (segmenter) {
    return Array.from(segmenter.segment(normalized), (part) => part.segment);
  }
  return Array.from(normalized);
}

export function graphemeLength(text: string): number {
  return toGraphemes(text).length;
}

export function normalizeInput(text: string): string {
  return text.replace(/\r\n?/g, "\n").normalize("NFC");
}
