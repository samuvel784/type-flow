import { STAGES } from "@/content/curriculum";
import type { StageDefinition } from "@/content/types";
import { weightedAverageWpm } from "@/lib/typing/metrics";
import type { SessionRecord, Progress } from "./schema";

export interface StageProgress {
  stage: StageDefinition;
  completedCount: number;
  passed: boolean;
  mastered: boolean;
  unlocked: boolean;
  bestNetWpm: number;
  averageFinalAccuracy: number;
  averageKeystrokeAccuracy: number;
}

export interface ProgressStatistics {
  totalSessions: number;
  completedSessions: number;
  bestNetWpm: number;
  averageNetWpm: number;
  averageKeystrokeAccuracy: number;
  averageFinalAccuracy: number;
  totalPracticeMs: number;
  activeDays: number;
  currentStreak: number;
}

function isEligible(session: SessionRecord): boolean {
  return session.status === "completed" && session.finalTextAccuracy >= 0;
}

function localDateKey(timestamp: number): string {
  const date = new Date(timestamp);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getStageProgress(progress: Progress): StageProgress[] {
  const stages = STAGES.map((stage) => {
    const stageSessions = progress.sessions.filter(
      (session) =>
        session.sessionMode === "curriculum" &&
        session.stageId === stage.id &&
        isEligible(session),
    );

    const qualifying = stageSessions.filter(
      (session) =>
        session.finalTextAccuracy >= stage.unlock.minFinalAccuracy &&
        session.keystrokeAccuracy >= stage.unlock.minKeystrokeAccuracy,
    );
    const masteredSessions = stageSessions.filter(
      (session) =>
        session.finalTextAccuracy >= stage.mastery.minFinalAccuracy &&
        session.keystrokeAccuracy >= stage.mastery.minKeystrokeAccuracy,
    );

    const distinctQualifying = new Set(
      qualifying.map((session) => session.challengeSlug ?? session.id),
    );
    const distinctMastered = new Set(
      masteredSessions.map((session) => session.challengeSlug ?? session.id),
    );

    const bestNetWpm = stageSessions.reduce(
      (best, session) => Math.max(best, session.netWpm),
      0,
    );
    const averageFinalAccuracy =
      stageSessions.length > 0
        ? stageSessions.reduce((sum, s) => sum + s.finalTextAccuracy, 0) /
          stageSessions.length
        : 0;
    const averageKeystrokeAccuracy =
      stageSessions.length > 0
        ? stageSessions.reduce((sum, s) => sum + s.keystrokeAccuracy, 0) /
          stageSessions.length
        : 0;

    return {
      stage,
      completedCount: distinctQualifying.size,
      passed: distinctQualifying.size >= stage.unlock.minChallenges,
      mastered: distinctMastered.size >= stage.mastery.minChallenges,
      unlocked: stage.id === 1,
      bestNetWpm,
      averageFinalAccuracy,
      averageKeystrokeAccuracy,
    };
  });

  // Unlocking is a strict chain: a stage opens only when every prior stage is
  // passed. Free-practice sessions never contribute.
  for (let index = 1; index < stages.length; index += 1) {
    stages[index].unlocked = stages[index - 1].passed;
  }

  return stages;
}

export function getCurrentStage(progress: Progress): StageProgress {
  const stages = getStageProgress(progress);
  return stages.find((entry) => entry.unlocked && !entry.passed) ?? stages[stages.length - 1];
}

export function getProgressStatistics(progress: Progress): ProgressStatistics {
  const completed = progress.sessions.filter(isEligible);
  const accuracyWeight = completed.reduce(
    (sum, session) => sum + session.correctEntryEvents,
    0,
  );

  const bestNetWpm = completed.reduce(
    (best, session) => Math.max(best, session.netWpm),
    0,
  );

  const averageNetWpm = weightedAverageWpm(
    completed.map((session) => ({
      netWpm: session.netWpm,
      durationMs: session.durationMs,
    })),
  );

  const averageKeystrokeAccuracy =
    accuracyWeight > 0
      ? completed.reduce(
          (sum, session) =>
            sum + session.keystrokeAccuracy * session.correctEntryEvents,
          0,
        ) / accuracyWeight
      : 0;

  const averageFinalAccuracy =
    completed.length > 0
      ? completed.reduce((sum, session) => sum + session.finalTextAccuracy, 0) /
        completed.length
      : 0;

  const dayKeys = Array.from(
    new Set(completed.map((session) => localDateKey(session.endedAt))),
  ).sort();

  const daySet = new Set(dayKeys);
  let streak = 0;
  const cursor = new Date();
  // A streak may be alive if the last practice was today or yesterday.
  for (let offset = 0; offset < 3650; offset += 1) {
    const key = localDateKey(cursor.getTime());
    if (daySet.has(key)) {
      streak += 1;
    } else if (offset > 0) {
      break;
    }
    cursor.setDate(cursor.getDate() - 1);
  }

  return {
    totalSessions: progress.sessions.length,
    completedSessions: completed.length,
    bestNetWpm,
    averageNetWpm,
    averageKeystrokeAccuracy,
    averageFinalAccuracy,
    totalPracticeMs: progress.sessions.reduce(
      (sum, session) => sum + session.durationMs,
      0,
    ),
    activeDays: dayKeys.length,
    currentStreak: streak,
  };
}

export function getDailyActivity(
  progress: Progress,
  days = 14,
): Array<{ date: string; sessions: number; minutes: number }> {
  const buckets = new Map<string, { sessions: number; ms: number }>();
  const now = new Date();

  for (let offset = days - 1; offset >= 0; offset -= 1) {
    const date = new Date(now);
    date.setDate(now.getDate() - offset);
    buckets.set(localDateKey(date.getTime()), { sessions: 0, ms: 0 });
  }

  for (const session of progress.sessions) {
    const key = localDateKey(session.endedAt);
    const bucket = buckets.get(key);
    if (!bucket) continue;
    bucket.sessions += 1;
    bucket.ms += session.durationMs;
  }

  return Array.from(buckets.entries()).map(([date, bucket]) => ({
    date,
    sessions: bucket.sessions,
    minutes: Math.round(bucket.ms / 60_000),
  }));
}

export function getRecentSessions(
  progress: Progress,
  limit = 8,
): SessionRecord[] {
  return [...progress.sessions]
    .sort((a, b) => b.endedAt - a.endedAt)
    .slice(0, limit);
}
