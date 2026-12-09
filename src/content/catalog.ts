import { buildChallenge } from "./define";
import { STAGES } from "./curriculum";
import type { Challenge, StageDefinition } from "./types";
import { stage01 } from "./stages/01-basics";
import { stage02 } from "./stages/02-home-row";
import { stage03 } from "./stages/03-upper-row";
import { stage04 } from "./stages/04-lower-row";
import { stage05 } from "./stages/05-alphabet";
import { stage06 } from "./stages/06-phrases";
import { stage07 } from "./stages/07-capitalization";
import { stage08 } from "./stages/08-punctuation";
import { stage09 } from "./stages/09-numbers";
import { stage10 } from "./stages/10-symbols";
import { stage11 } from "./stages/11-sentences";
import { stage12 } from "./stages/12-paragraphs";
import { stage13 } from "./stages/13-practical";
import { stage14 } from "./stages/14-advanced";
import { stage15 } from "./stages/15-expert";
import type { RawChallenge } from "./types";

export const CHALLENGES_PER_STAGE = 16;

const sources: RawChallenge[][] = [
  stage01,
  stage02,
  stage03,
  stage04,
  stage05,
  stage06,
  stage07,
  stage08,
  stage09,
  stage10,
  stage11,
  stage12,
  stage13,
  stage14,
  stage15,
];

const malformed = sources.findIndex(
  (source) => source.length !== CHALLENGES_PER_STAGE,
);

if (malformed !== -1) {
  throw new Error(
    `Stage ${malformed + 1} has ${sources[malformed].length} challenges; expected ${CHALLENGES_PER_STAGE}.`,
  );
}

export const CHALLENGES: Challenge[] = sources.flatMap((source, stageIndex) => {
  const stage = STAGES[stageIndex];
  return source.map((raw, index) =>
    buildChallenge(stage.id, stage.difficulty, index, raw),
  );
});

export const CHALLENGE_BY_SLUG = new Map(
  CHALLENGES.map((challenge) => [challenge.slug, challenge]),
);

export const CHALLENGE_BY_ID = new Map(
  CHALLENGES.map((challenge) => [challenge.id, challenge]),
);

const byStage = new Map<number, Challenge[]>();
for (const challenge of CHALLENGES) {
  const list = byStage.get(challenge.stageId) ?? [];
  list.push(challenge);
  byStage.set(challenge.stageId, list);
}

export interface StageSummary extends StageDefinition {
  challenges: Challenge[];
  totalWords: number;
  totalCharacters: number;
  estimatedMinutes: number;
}

export const STAGE_SUMMARIES: StageSummary[] = STAGES.map((stage) => {
  const challenges = byStage.get(stage.id) ?? [];
  const totalWords = challenges.reduce(
    (sum, challenge) => sum + challenge.wordCount,
    0,
  );
  const totalCharacters = challenges.reduce(
    (sum, challenge) => sum + challenge.characterCount,
    0,
  );
  return {
    ...stage,
    challenges,
    totalWords,
    totalCharacters,
    estimatedMinutes: Math.max(
      1,
      Math.round(
        challenges.reduce(
          (sum, challenge) => sum + challenge.estimatedDuration,
          0,
        ) / 60,
      ),
    ),
  };
});

export function getChallenge(slug: string): Challenge | undefined {
  return CHALLENGE_BY_SLUG.get(slug);
}

export function getStageChallenges(stageId: number): Challenge[] {
  return byStage.get(stageId) ?? [];
}

export function getNextChallenge(challenge: Challenge): Challenge | undefined {
  const index = CHALLENGES.findIndex((item) => item.slug === challenge.slug);
  return index >= 0 ? CHALLENGES[index + 1] : undefined;
}

export function getPreviousChallenge(
  challenge: Challenge,
): Challenge | undefined {
  const index = CHALLENGES.findIndex((item) => item.slug === challenge.slug);
  return index > 0 ? CHALLENGES[index - 1] : undefined;
}

export function getFirstChallengeOfStage(stageId: number): Challenge | undefined {
  return getStageChallenges(stageId)[0];
}

export const TOTAL_WORDS = CHALLENGES.reduce(
  (sum, challenge) => sum + challenge.wordCount,
  0,
);

export const TOTAL_CHARACTERS = CHALLENGES.reduce(
  (sum, challenge) => sum + challenge.characterCount,
  0,
);
