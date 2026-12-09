import { z } from "zod";

export const STAGE_IDS = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15,
] as const;

export type StageId = (typeof STAGE_IDS)[number];

export const DIFFICULTIES = [
  "beginner",
  "easy",
  "intermediate",
  "advanced",
  "expert",
] as const;

export type Difficulty = (typeof DIFFICULTIES)[number];

export const CONTENT_TYPES = [
  "drill",
  "letters",
  "words",
  "phrase",
  "sentence",
  "paragraph",
  "practical",
  "advanced",
] as const;

export type ContentType = (typeof CONTENT_TYPES)[number];

export const SOURCE_TYPES = ["original", "synthetic"] as const;
export type SourceType = (typeof SOURCE_TYPES)[number];

export const rawChallengeSchema = z.object({
  title: z.string().min(3).max(90),
  objective: z.string().min(10).max(240),
  text: z.string().min(1),
  skillTags: z.array(z.string().min(1)).min(1),
  contentType: z.enum(CONTENT_TYPES),
  sourceType: z.enum(SOURCE_TYPES),
  sourceUrl: z
    .string()
    .refine((value) => {
      try {
        new URL(value);
        return true;
      } catch {
        return false;
      }
    }, "sourceUrl must be an absolute URL")
    .optional(),
});

export type RawChallenge = z.infer<typeof rawChallengeSchema>;

export const challengeSchema = z.object({
  id: z.string().regex(/^s\d{2}-\d{2}$/),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(3),
  stageId: z.number().int().min(1).max(15),
  level: z.number().int().min(1).max(15),
  difficulty: z.enum(DIFFICULTIES),
  objective: z.string().min(10),
  skillTags: z.array(z.string().min(1)).min(1),
  text: z.string().min(1),
  locale: z.literal("en"),
  keyboardLayout: z.literal("us-qwerty"),
  wordCount: z.number().int().positive(),
  characterCount: z.number().int().positive(),
  estimatedDuration: z.number().int().positive(),
  contentType: z.enum(CONTENT_TYPES),
  sourceType: z.enum(SOURCE_TYPES),
  sourceUrl: z.string().optional(),
  license: z.literal("Proprietary"),
  reviewedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

export type Challenge = z.infer<typeof challengeSchema>;

export interface StageDefinition {
  id: StageId;
  title: string;
  subtitle: string;
  objective: string;
  difficulty: Difficulty;
  skills: string[];
  /** Sessions required, at the stated thresholds, to mark the stage complete. */
  unlock: {
    minChallenges: number;
    minFinalAccuracy: number;
    minKeystrokeAccuracy: number;
  };
  /** Stricter thresholds shown on the dashboard as mastery. */
  mastery: {
    minChallenges: number;
    minFinalAccuracy: number;
    minKeystrokeAccuracy: number;
  };
}
