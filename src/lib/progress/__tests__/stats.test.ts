import { beforeEach, describe, expect, it, vi } from "vitest";
import { createEmptyProgress, type Progress, type SessionRecord } from "../schema";
import {
  getCurrentStage,
  getDailyActivity,
  getProgressStatistics,
  getRecentSessions,
  getStageProgress,
} from "../stats";

const baseSession: SessionRecord = {
  id: "base",
  sessionMode: "curriculum",
  challengeSlug: "s01-one",
  challengeTitle: "One",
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

function session(overrides: Partial<SessionRecord> = {}): SessionRecord {
  return { ...baseSession, ...overrides };
}

function withSessions(sessions: SessionRecord[]): Progress {
  const progress = createEmptyProgress(1_700_000_000_000);
  return { ...progress, sessions };
}

describe("progress statistics", () => {
  beforeEach(() => {
    vi.useRealTimers();
  });

  it("unlocks the next stage only after enough distinct qualifying sessions", () => {
    const four = withSessions(
      Array.from({ length: 4 }, (_, index) =>
        session({ id: `id-${index}`, challengeSlug: `s01-${index}` }),
      ),
    );
    expect(getStageProgress(four)[0].passed).toBe(false);
    expect(getStageProgress(four)[1].unlocked).toBe(false);

    const five = withSessions(
      Array.from({ length: 5 }, (_, index) =>
        session({ id: `id-${index}`, challengeSlug: `s01-${index}` }),
      ),
    );
    const stages = getStageProgress(five);
    expect(stages[0].completedCount).toBe(5);
    expect(stages[0].passed).toBe(true);
    expect(stages[1].unlocked).toBe(true);
    expect(stages[2].unlocked).toBe(false);
    expect(getCurrentStage(five).stage.id).toBe(2);
  });

  it("does not count repeated attempts on the same exercise twice", () => {
    const repeated = withSessions(
      Array.from({ length: 8 }, (_, index) =>
        session({ id: `id-${index}`, challengeSlug: "s01-one" }),
      ),
    );
    expect(getStageProgress(repeated)[0].completedCount).toBe(1);
    expect(getStageProgress(repeated)[0].passed).toBe(false);
  });

  it("excludes free, custom and timed-out sessions from stage unlocking", () => {
    const progress = withSessions([
      ...Array.from({ length: 5 }, (_, index) =>
        session({
          id: `curriculum-${index}`,
          challengeSlug: `s01-${index}`,
          sessionMode: "free",
        }),
      ),
      ...Array.from({ length: 5 }, (_, index) =>
        session({
          id: `expired-${index}`,
          challengeSlug: `s01-expired-${index}`,
          status: "time_expired",
        }),
      ),
    ]);
    expect(getStageProgress(progress)[0].completedCount).toBe(0);
    expect(getStageProgress(progress)[1].unlocked).toBe(false);
  });

  it("requires both accuracy thresholds for a qualifying session", () => {
    const progress = withSessions([
      ...Array.from({ length: 5 }, (_, index) =>
        session({
          id: `low-${index}`,
          challengeSlug: `s01-${index}`,
          finalTextAccuracy: 94,
        }),
      ),
      ...Array.from({ length: 5 }, (_, index) =>
        session({
          id: `lowkeys-${index}`,
          challengeSlug: `s01-b-${index}`,
          keystrokeAccuracy: 89,
        }),
      ),
    ]);
    expect(getStageProgress(progress)[0].completedCount).toBe(0);
  });

  it("calculates mastery separately from passing", () => {
    const progress = withSessions(
      Array.from({ length: 10 }, (_, index) =>
        session({
          id: `mastery-${index}`,
          challengeSlug: `s01-${index}`,
          finalTextAccuracy: 99,
          keystrokeAccuracy: 96,
        }),
      ),
    );
    const first = getStageProgress(progress)[0];
    expect(first.passed).toBe(true);
    expect(first.mastered).toBe(true);
  });

  it("weights average net WPM by practice duration", () => {
    const progress = withSessions([
      session({ id: "a", durationMs: 60_000, netWpm: 20 }),
      session({ id: "b", durationMs: 180_000, netWpm: 60 }),
    ]);
    const stats = getProgressStatistics(progress);
    expect(stats.averageNetWpm).toBeCloseTo(50, 5);
    expect(stats.bestNetWpm).toBe(60);
    expect(stats.completedSessions).toBe(2);
    expect(stats.totalPracticeMs).toBe(240_000);
  });

  it("counts streak days from today or yesterday without inventing days", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 10, 27, 12, 0, 0));
    const today = new Date(2026, 10, 27, 9).getTime();
    const yesterday = new Date(2026, 10, 26, 9).getTime();
    const twoDaysAgo = new Date(2026, 10, 25, 9).getTime();

    const progress = withSessions([
      session({ id: "1", endedAt: today }),
      session({ id: "2", endedAt: yesterday }),
      session({ id: "3", endedAt: twoDaysAgo }),
    ]);
    const stats = getProgressStatistics(progress);
    expect(stats.currentStreak).toBe(3);
    expect(stats.activeDays).toBe(3);
  });

  it("returns recent sessions newest first", () => {
    const progress = withSessions([
      session({ id: "old", endedAt: 1_000 }),
      session({ id: "new", endedAt: 3_000 }),
      session({ id: "middle", endedAt: 2_000 }),
    ]);
    expect(getRecentSessions(progress, 2).map((item) => item.id)).toEqual([
      "new",
      "middle",
    ]);
  });

  it("builds a 14-day activity window even without sessions", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 10, 27, 12, 0, 0));
    const activity = getDailyActivity(createEmptyProgress(), 14);
    expect(activity).toHaveLength(14);
    expect(activity.every((day) => day.sessions === 0)).toBe(true);
  });
});
