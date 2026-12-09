import { z } from "zod";

export const sessionRecordSchema = z.object({
  id: z.string().min(1),
  sessionMode: z.enum(["curriculum", "free", "custom"]),
  challengeSlug: z.string().nullable(),
  challengeTitle: z.string().nullable(),
  stageId: z.number().int().min(1).max(15).nullable(),
  status: z.enum(["completed", "time_expired"]),
  startedAt: z.number().int().positive(),
  endedAt: z.number().int().positive(),
  durationMs: z.number().int().positive(),
  targetCharacterCount: z.number().int().positive(),
  enteredCharacterCount: z.number().int().min(0),
  correctEntryEvents: z.number().int().min(0),
  incorrectEntryEvents: z.number().int().min(0),
  correctedMistakes: z.number().int().min(0),
  uncorrectedMistakes: z.number().int().min(0),
  grossWpm: z.number().finite().min(0),
  netWpm: z.number().finite().min(0),
  keystrokeAccuracy: z.number().min(0).max(100),
  finalTextAccuracy: z.number().min(0).max(100),
  strictMode: z.boolean(),
  caseSensitive: z.boolean(),
});

export type SessionRecord = z.infer<typeof sessionRecordSchema>;

export const preferencesSchema = z.object({
  soundEnabled: z.boolean(),
  caseSensitive: z.boolean(),
  strictMode: z.boolean(),
});

export type Preferences = z.infer<typeof preferencesSchema>;

export const DEFAULT_PREFERENCES: Preferences = {
  soundEnabled: false,
  caseSensitive: true,
  strictMode: false,
};

export const progressSchema = z.object({
  version: z.literal(1),
  createdAt: z.number().int().positive(),
  updatedAt: z.number().int().positive(),
  sessions: z.array(sessionRecordSchema).max(500),
  preferences: preferencesSchema,
});

export type Progress = z.infer<typeof progressSchema>;

export const THEME_KEY = "typeflow.theme.v1";
export const PROGRESS_KEY = "typeflow.progress.v1";

export const themeSchema = z.enum(["light", "dark", "system"]);
export type ThemePreference = z.infer<typeof themeSchema>;

export function createEmptyProgress(now = Date.now()): Progress {
  return {
    version: 1,
    createdAt: now,
    updatedAt: now,
    sessions: [],
    preferences: { ...DEFAULT_PREFERENCES },
  };
}
