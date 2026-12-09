import { CHALLENGES, CHALLENGES_PER_STAGE, STAGE_SUMMARIES } from "./catalog";
import { rawChallengeSchema, challengeSchema } from "./types";
import type { Challenge } from "./types";

export interface ContentIssue {
  kind:
    | "schema"
    | "count"
    | "duplicate-slug"
    | "duplicate-id"
    | "duplicate-title"
    | "duplicate-text"
    | "duplicate-sentence"
    | "near-duplicate"
    | "derived-count"
    | "formatting";
  message: string;
  challengeIds: string[];
}

export interface ContentValidationReport {
  challengeCount: number;
  stageCount: number;
  sentenceCount: number;
  uniqueSentenceCount: number;
  issues: ContentIssue[];
  nearDuplicatePairs: Array<{
    left: string;
    right: string;
    similarity: number;
  }>;
}

/** Normalize text only for duplicate comparison; the original stays untouched. */
export function normalizeForComparison(text: string): string {
  return text
    .normalize("NFKC")
    .toLocaleLowerCase("en")
    .replace(/[^\p{L}\p{N}\s]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+(?=[\p{L}\p{N}"'(])/gu)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
}

export function tokenSet(text: string): Set<string> {
  return new Set(normalizeForComparison(text).split(" ").filter(Boolean));
}

export function jaccardSimilarity(a: string, b: string): number {
  const left = tokenSet(a);
  const right = tokenSet(b);
  if (left.size === 0 && right.size === 0) return 1;
  let intersection = 0;
  for (const token of left) {
    if (right.has(token)) intersection += 1;
  }
  const union = left.size + right.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

function addIssue(
  issues: ContentIssue[],
  issue: ContentIssue,
): void {
  issues.push(issue);
}

export function validateCatalog(
  challenges: Challenge[] = CHALLENGES,
): ContentValidationReport {
  const issues: ContentIssue[] = [];

  if (challenges.length !== CHALLENGES_PER_STAGE * 15) {
    addIssue(issues, {
      kind: "count",
      message: `Expected ${CHALLENGES_PER_STAGE * 15} challenges, received ${challenges.length}.`,
      challengeIds: [],
    });
  }

  for (const stage of STAGE_SUMMARIES) {
    if (stage.challenges.length !== CHALLENGES_PER_STAGE) {
      addIssue(issues, {
        kind: "count",
        message: `Stage ${stage.id} has ${stage.challenges.length} challenges.`,
        challengeIds: stage.challenges.map((challenge) => challenge.id),
      });
    }
  }

  const idCounts = new Map<string, number>();
  const slugCounts = new Map<string, number>();
  const titleCounts = new Map<string, number>();
  const normalizedTexts = new Map<string, string>();
  const sentenceOwners = new Map<string, string>();
  const sentences: Array<{ id: string; text: string }> = [];
  let sentenceCount = 0;

  for (const challenge of challenges) {
    const parsed = challengeSchema.safeParse(challenge);
    if (!parsed.success) {
      addIssue(issues, {
        kind: "schema",
        message: `${challenge.id} fails the challenge schema: ${parsed.error.issues
          .map((issue) => issue.message)
          .join("; ")}`,
        challengeIds: [challenge.id],
      });
    }

    idCounts.set(challenge.id, (idCounts.get(challenge.id) ?? 0) + 1);
    slugCounts.set(challenge.slug, (slugCounts.get(challenge.slug) ?? 0) + 1);
    titleCounts.set(challenge.title, (titleCounts.get(challenge.title) ?? 0) + 1);

    if (challenge.text !== challenge.text.trim()) {
      addIssue(issues, {
        kind: "formatting",
        message: `${challenge.id} has leading or trailing whitespace.`,
        challengeIds: [challenge.id],
      });
    }
    if (/\s{2,}/.test(challenge.text.replace(/\n/g, " "))) {
      addIssue(issues, {
        kind: "formatting",
        message: `${challenge.id} contains repeated spaces.`,
        challengeIds: [challenge.id],
      });
    }

    const normalized = normalizeForComparison(challenge.text);
    const existing = normalizedTexts.get(normalized);
    if (existing) {
      addIssue(issues, {
        kind: "duplicate-text",
        message: `${challenge.id} repeats the text of ${existing}.`,
        challengeIds: [existing, challenge.id],
      });
    } else {
      normalizedTexts.set(normalized, challenge.id);
    }

    for (const sentence of splitSentences(challenge.text)) {
      const normalizedSentence = normalizeForComparison(sentence);
      if (!normalizedSentence) continue;
      sentenceCount += 1;
      sentences.push({ id: challenge.id, text: normalizedSentence });
      const owner = sentenceOwners.get(normalizedSentence);
      if (owner) {
        addIssue(issues, {
          kind: "duplicate-sentence",
          message: `${challenge.id} repeats a sentence already used by ${owner}.`,
          challengeIds: [owner, challenge.id],
        });
      } else {
        sentenceOwners.set(normalizedSentence, challenge.id);
      }
    }
  }

  for (const [id, count] of idCounts) {
    if (count > 1) {
      addIssue(issues, {
        kind: "duplicate-id",
        message: `Challenge id ${id} appears ${count} times.`,
        challengeIds: [id],
      });
    }
  }
  for (const [slug, count] of slugCounts) {
    if (count > 1) {
      addIssue(issues, {
        kind: "duplicate-slug",
        message: `Challenge slug ${slug} appears ${count} times.`,
        challengeIds: [],
      });
    }
  }
  for (const [title, count] of titleCounts) {
    if (count > 1) {
      addIssue(issues, {
        kind: "duplicate-title",
        message: `Challenge title "${title}" appears ${count} times.`,
        challengeIds: [],
      });
    }
  }

  const nearDuplicatePairs: ContentValidationReport["nearDuplicatePairs"] = [];
  const reported = new Set<string>();
  for (let left = 0; left < challenges.length; left += 1) {
    for (let right = left + 1; right < challenges.length; right += 1) {
      const similarity = jaccardSimilarity(
        challenges[left].text,
        challenges[right].text,
      );
      if (similarity >= 0.9) {
        const key = [challenges[left].id, challenges[right].id].join("|");
        if (!reported.has(key)) {
          reported.add(key);
          nearDuplicatePairs.push({
            left: challenges[left].id,
            right: challenges[right].id,
            similarity,
          });
          addIssue(issues, {
            kind: "near-duplicate",
            message: `${challenges[left].id} and ${challenges[right].id} are ${Math.round(
              similarity * 100,
            )}% similar by word set.`,
            challengeIds: [challenges[left].id, challenges[right].id],
          });
        }
      }
    }
  }

  return {
    challengeCount: challenges.length,
    stageCount: new Set(challenges.map((challenge) => challenge.stageId)).size,
    sentenceCount,
    uniqueSentenceCount: sentenceOwners.size,
    issues,
    nearDuplicatePairs,
  };
}

/** Verifies authoring-time derived fields against the raw text. */
export function validateDerivedCounts(
  challenge: Challenge,
  raw: unknown,
): ContentIssue[] {
  const issues: ContentIssue[] = [];
  const parsed = rawChallengeSchema.safeParse(raw);
  if (!parsed.success) return issues;

  const graphemes = Array.from(parsed.data.text);
  if (challenge.characterCount !== graphemes.length) {
    issues.push({
      kind: "derived-count",
      message: `${challenge.id} characterCount does not match its text.`,
      challengeIds: [challenge.id],
    });
  }
  const words = parsed.data.text.trim().split(/\s+/).filter(Boolean).length;
  if (challenge.wordCount !== words) {
    issues.push({
      kind: "derived-count",
      message: `${challenge.id} wordCount does not match its text.`,
      challengeIds: [challenge.id],
    });
  }
  return issues;
}

export const CONTENT_VALIDATION = validateCatalog();
