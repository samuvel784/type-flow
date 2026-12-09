import { describe, expect, it } from "vitest";
import {
  CHALLENGES,
  CHALLENGES_PER_STAGE,
  STAGE_SUMMARIES,
  TOTAL_CHARACTERS,
  TOTAL_WORDS,
} from "../catalog";
import {
  normalizeForComparison,
  splitSentences,
  validateCatalog,
} from "../validate";
import { challengeSchema } from "../types";

describe("curriculum content", () => {
  const report = validateCatalog(CHALLENGES);

  it("contains 240 challenges, 15 stages and 16 exercises per stage", () => {
    expect(CHALLENGES).toHaveLength(240);
    expect(STAGE_SUMMARIES).toHaveLength(15);
    for (const stage of STAGE_SUMMARIES) {
      expect(stage.challenges).toHaveLength(CHALLENGES_PER_STAGE);
    }
  });

  it("passes every schema and derivation check", () => {
    expect(report.issues).toEqual([]);
    for (const challenge of CHALLENGES) {
      expect(challengeSchema.safeParse(challenge).success).toBe(true);
    }
  });

  it("has no duplicate normalized text, sentence or slug", () => {
    expect(report.uniqueSentenceCount).toBe(report.sentenceCount);
    expect(report.nearDuplicatePairs).toHaveLength(0);
    const slugs = new Set(CHALLENGES.map((challenge) => challenge.slug));
    const ids = new Set(CHALLENGES.map((challenge) => challenge.id));
    expect(slugs.size).toBe(CHALLENGES.length);
    expect(ids.size).toBe(CHALLENGES.length);
  });

  it("derives counts from the raw text rather than hard-coding them", () => {
    expect(TOTAL_WORDS).toBe(
      CHALLENGES.reduce((sum, challenge) => sum + challenge.wordCount, 0),
    );
    expect(TOTAL_CHARACTERS).toBe(
      CHALLENGES.reduce((sum, challenge) => sum + challenge.characterCount, 0),
    );
    expect(TOTAL_WORDS).toBeGreaterThan(3_000);
    expect(TOTAL_CHARACTERS).toBeGreaterThan(15_000);
  });

  it("uses unique titles and a reviewed date on every challenge", () => {
    const titles = new Set(CHALLENGES.map((challenge) => challenge.title));
    expect(titles.size).toBe(CHALLENGES.length);
    for (const challenge of CHALLENGES) {
      expect(challenge.reviewedAt).toBe("2026-11-25");
      expect(challenge.license).toBe("Proprietary");
      expect(challenge.locale).toBe("en");
    }
  });

  it("splits sentences without producing empty entries", () => {
    const sentences = splitSentences(
      "First sentence. Second one! Is this third? Yes.",
    );
    expect(sentences).toEqual([
      "First sentence.",
      "Second one!",
      "Is this third?",
      "Yes.",
    ]);
  });

  it("normalizes punctuation only for comparison", () => {
    expect(normalizeForComparison("Hello,   WORLD!")).toBe("hello world");
  });
});
