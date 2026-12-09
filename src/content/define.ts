import { toGraphemes } from "@/lib/typing/segment";
import type { Challenge, Difficulty, RawChallenge } from "./types";

/**
 * Small authoring helper so a challenge only declares real information.
 * Counts, ids, slugs and levels are derived, never hand-entered.
 */
export function c(
  title: string,
  objective: string,
  text: string,
  skillTags: string[],
  contentType: RawChallenge["contentType"],
  sourceType: RawChallenge["sourceType"] = "original",
): RawChallenge {
  return {
    title,
    objective,
    text,
    skillTags,
    contentType,
    sourceType,
  };
}

export function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function countCharacters(text: string): number {
  return toGraphemes(text).length;
}

/**
 * Estimated duration assumes a deliberately modest 30 WPM. It is a planning
 * hint, not a prediction of any user's performance.
 */
export function estimateDuration(characterCount: number): number {
  return Math.max(5, Math.round((characterCount / 5 / 30) * 60));
}

export function buildChallenge(
  stageId: number,
  difficulty: Difficulty,
  index: number,
  raw: RawChallenge,
): Challenge {
  const characterCount = countCharacters(raw.text);
  return {
    id: `s${String(stageId).padStart(2, "0")}-${String(index + 1).padStart(2, "0")}`,
    slug: `s${String(stageId).padStart(2, "0")}-${slugify(raw.title)}`,
    title: raw.title,
    stageId,
    level: stageId,
    difficulty,
    objective: raw.objective,
    skillTags: raw.skillTags,
    text: raw.text,
    locale: "en",
    keyboardLayout: "us-qwerty",
    wordCount: countWords(raw.text),
    characterCount,
    estimatedDuration: estimateDuration(characterCount),
    contentType: raw.contentType,
    sourceType: raw.sourceType,
    ...(raw.sourceUrl ? { sourceUrl: raw.sourceUrl } : {}),
    license: "Proprietary",
    reviewedAt: "2026-11-25",
  };
}
