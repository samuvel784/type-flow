import { beforeEach, describe, expect, it } from "vitest";
import {
  addSessionToProgress,
  clearProgress,
  exportProgressJson,
  importProgressJson,
  isStorageAvailable,
  loadProgress,
  loadThemePreference,
  saveProgress,
  saveThemePreference,
} from "../storage";
import {
  createEmptyProgress,
  PROGRESS_KEY,
  THEME_KEY,
  type Progress,
  type SessionRecord,
} from "../schema";

const session: SessionRecord = {
  id: "session-1",
  sessionMode: "curriculum",
  challengeSlug: "s01-test",
  challengeTitle: "Test",
  stageId: 1,
  status: "completed",
  startedAt: 1_700_000_000_000,
  endedAt: 1_700_000_060_000,
  durationMs: 60_000,
  targetCharacterCount: 50,
  enteredCharacterCount: 50,
  correctEntryEvents: 50,
  incorrectEntryEvents: 0,
  correctedMistakes: 0,
  uncorrectedMistakes: 0,
  grossWpm: 50,
  netWpm: 50,
  keystrokeAccuracy: 100,
  finalTextAccuracy: 100,
  strictMode: false,
  caseSensitive: true,
};

describe("local progress storage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("detects available localStorage", () => {
    expect(isStorageAvailable()).toBe(true);
  });

  it("round-trips a validated progress object", () => {
    const progress = createEmptyProgress(1_700_000_000_000);
    expect(saveProgress(progress)).toBe(true);
    expect(loadProgress()).toEqual(progress);
  });

  it("falls back to an empty progress object for invalid JSON or schema", () => {
    localStorage.setItem(PROGRESS_KEY, "{not json");
    expect(loadProgress().sessions).toEqual([]);
    localStorage.setItem(PROGRESS_KEY, JSON.stringify({ version: 99 }));
    expect(loadProgress().sessions).toEqual([]);
  });

  it("adds a session once and ignores duplicate ids", () => {
    const empty = createEmptyProgress(1_700_000_000_000);
    const added = addSessionToProgress(empty, session);
    expect(added.sessions).toHaveLength(1);
    const duplicate = addSessionToProgress(added, session);
    expect(duplicate.sessions).toHaveLength(1);
  });

  it("rejects an invalid session record instead of storing it", () => {
    const empty = createEmptyProgress(1_700_000_000_000);
    const invalid = { ...session, finalTextAccuracy: 140 };
    const result = addSessionToProgress(empty, invalid as SessionRecord);
    expect(result.sessions).toHaveLength(0);
  });

  it("exports and imports progress", () => {
    const progress: Progress = {
      ...createEmptyProgress(1_700_000_000_000),
      sessions: [session],
    };
    const json = exportProgressJson(progress);
    const imported = importProgressJson(json);
    expect(imported.ok).toBe(true);
    if (imported.ok) {
      expect(imported.progress.sessions[0].id).toBe("session-1");
    }
  });

  it("returns useful errors for invalid imports", () => {
    expect(importProgressJson("not json")).toEqual({
      ok: false,
      error: "This file contains invalid JSON.",
    });
    expect(importProgressJson("{}").ok).toBe(false);
  });

  it("clears progress without touching the theme preference", () => {
    const progress = createEmptyProgress(1_700_000_000_000);
    saveProgress(progress);
    saveThemePreference("dark");
    clearProgress();
    expect(localStorage.getItem(PROGRESS_KEY)).toBeNull();
    expect(localStorage.getItem(THEME_KEY)).toBe("dark");
  });

  it("validates and stores theme values", () => {
    expect(loadThemePreference()).toBe("system");
    saveThemePreference("dark");
    expect(loadThemePreference()).toBe("dark");
    localStorage.setItem(THEME_KEY, "sepia");
    expect(loadThemePreference()).toBe("system");
  });
});
