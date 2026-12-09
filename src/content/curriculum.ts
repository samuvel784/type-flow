import type { StageDefinition } from "./types";

const commonUnlock = {
  minChallenges: 5,
  minFinalAccuracy: 95,
  minKeystrokeAccuracy: 90,
};

const commonMastery = {
  minChallenges: 10,
  minFinalAccuracy: 98,
  minKeystrokeAccuracy: 95,
};

export const STAGES: StageDefinition[] = [
  {
    id: 1,
    title: "Home-row foundations",
    subtitle: "F and J anchors, then A S D K L",
    objective:
      "Find the F and J bumps without looking and return each finger to its home key.",
    difficulty: "beginner",
    skills: ["keyboard awareness", "finger placement", "home-row letters"],
    unlock: commonUnlock,
    mastery: commonMastery,
  },
  {
    id: 2,
    title: "Home-row mastery",
    subtitle: "Common words made from the home row",
    objective:
      "Build accuracy and rhythm on home-row words before adding other rows.",
    difficulty: "beginner",
    skills: ["home-row combinations", "common letter patterns", "accuracy"],
    unlock: commonUnlock,
    mastery: commonMastery,
  },
  {
    id: 3,
    title: "Upper-row keys",
    subtitle: "Q W E R T Y U I O P",
    objective:
      "Reach the upper row with the correct finger and return to the home row.",
    difficulty: "easy",
    skills: ["upper-row positions", "row transitions"],
    unlock: commonUnlock,
    mastery: commonMastery,
  },
  {
    id: 4,
    title: "Lower-row keys",
    subtitle: "Z X C V B N M",
    objective:
      "Reach the lower row without dropping the rest of the hand out of position.",
    difficulty: "easy",
    skills: ["lower-row positions", "three-row transitions"],
    unlock: commonUnlock,
    mastery: commonMastery,
  },
  {
    id: 5,
    title: "Complete alphabet",
    subtitle: "All letters in varied combinations",
    objective:
      "Type every letter accurately in short sequences and common words.",
    difficulty: "easy",
    skills: ["full alphabet", "letter combinations", "word sequences"],
    unlock: commonUnlock,
    mastery: commonMastery,
  },
  {
    id: 6,
    title: "Common phrases",
    subtitle: "Frequent words in natural order",
    objective:
      "Link familiar words into smooth phrases with even spacing.",
    difficulty: "intermediate",
    skills: ["frequent words", "spacing", "short phrases"],
    unlock: commonUnlock,
    mastery: commonMastery,
  },
  {
    id: 7,
    title: "Capitalization",
    subtitle: "Shift, names and sentence case",
    objective:
      "Use the opposite-hand shift key for capitals and release it promptly.",
    difficulty: "intermediate",
    skills: ["shift combinations", "sentence case", "proper nouns"],
    unlock: commonUnlock,
    mastery: commonMastery,
  },
  {
    id: 8,
    title: "Punctuation",
    subtitle: "Commas, quotes, colons and more",
    objective:
      "Type punctuation accurately while keeping the sentence readable.",
    difficulty: "intermediate",
    skills: ["punctuation", "quotation marks", "sentence rhythm"],
    unlock: commonUnlock,
    mastery: commonMastery,
  },
  {
    id: 9,
    title: "Numbers",
    subtitle: "Digits, dates, times and decimals",
    objective:
      "Reach the number row with confident fingers and keep number groups intact.",
    difficulty: "intermediate",
    skills: ["digits", "dates", "time formats", "decimals"],
    unlock: commonUnlock,
    mastery: commonMastery,
  },
  {
    id: 10,
    title: "Special symbols",
    subtitle: "Brackets, braces, math and currency",
    objective:
      "Combine letters, numbers and symbols without losing accuracy.",
    difficulty: "advanced",
    skills: ["symbols", "brackets", "mixed sequences"],
    unlock: commonUnlock,
    mastery: commonMastery,
  },
  {
    id: 11,
    title: "Sentence typing",
    subtitle: "Complete sentences with natural punctuation",
    objective:
      "Sustain accuracy across full sentences of mixed word length.",
    difficulty: "advanced",
    skills: ["sentences", "punctuation", "consistency"],
    unlock: commonUnlock,
    mastery: commonMastery,
  },
  {
    id: 12,
    title: "Paragraph typing",
    subtitle: "Multiple sentences and line transitions",
    objective:
      "Read ahead and keep a steady rhythm across paragraph-length text.",
    difficulty: "advanced",
    skills: ["paragraphs", "reading ahead", "line transitions"],
    unlock: commonUnlock,
    mastery: commonMastery,
  },
  {
    id: 13,
    title: "Practical typing",
    subtitle: "Messages, notes and documentation",
    objective:
      "Apply accurate typing to realistic everyday and professional text.",
    difficulty: "advanced",
    skills: ["professional writing", "documentation", "everyday text"],
    unlock: commonUnlock,
    mastery: commonMastery,
  },
  {
    id: 14,
    title: "Advanced typing",
    subtitle: "Complex vocabulary and mixed formats",
    objective:
      "Maintain control through long clauses, capitals, numbers and symbols.",
    difficulty: "expert",
    skills: ["complex vocabulary", "mixed format", "long passages"],
    unlock: commonUnlock,
    mastery: commonMastery,
  },
  {
    id: 15,
    title: "Expert practice",
    subtitle: "Sustained accuracy over long passages",
    objective:
      "Hold speed and accuracy together for extended, varied passages.",
    difficulty: "expert",
    skills: ["sustained accuracy", "endurance", "high precision"],
    unlock: commonUnlock,
    mastery: commonMastery,
  },
];

export const STAGE_BY_ID = new Map<number, StageDefinition>(
  STAGES.map((stage) => [stage.id, stage]),
);

export function getStage(stageId: number): StageDefinition {
  const stage = STAGE_BY_ID.get(stageId);
  if (!stage) throw new Error(`Unknown stage: ${stageId}`);
  return stage;
}
