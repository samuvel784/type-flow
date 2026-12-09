import { writeFileSync } from "node:fs";
import path from "node:path";
import {
  CHALLENGES,
  STAGE_SUMMARIES,
  TOTAL_CHARACTERS,
  TOTAL_WORDS,
} from "../src/content/catalog";
import { validateCatalog } from "../src/content/validate";

const report = validateCatalog(CHALLENGES);
const generatedAt = new Date().toISOString().slice(0, 10);

const stageRows = STAGE_SUMMARIES.map(
  (stage) =>
    `| ${String(stage.id).padStart(2, "0")} | ${stage.title} | ${stage.challenges.length} | ${stage.totalWords.toLocaleString("en")} | ${stage.totalCharacters.toLocaleString("en")} | ${stage.unlock.minChallenges} | ${stage.unlock.minFinalAccuracy}% | ${stage.unlock.minKeystrokeAccuracy}% |`,
).join("\n");

const issueLines =
  report.issues.length === 0
    ? "No issues were reported by the validator."
    : report.issues
        .map((issue) => `- **${issue.kind}**: ${issue.message}`)
        .join("\n");

const markdown = `# Challenge validation report

Generated on ${generatedAt} by \`npm run report:content\` (source: \`src/content/validate.ts\`).

## Summary

| Check | Result |
| --- | --- |
| Challenges | ${report.challengeCount} |
| Stages | ${report.stageCount} |
| Exercises per stage | ${STAGE_SUMMARIES[0]?.challenges.length ?? 0} |
| Total words | ${TOTAL_WORDS.toLocaleString("en")} |
| Total characters (grapheme clusters) | ${TOTAL_CHARACTERS.toLocaleString("en")} |
| Sentences | ${report.sentenceCount} |
| Unique normalized sentences | ${report.uniqueSentenceCount} |
| Duplicate sentence ratio | ${report.sentenceCount === 0 ? "n/a" : `${(((report.sentenceCount - report.uniqueSentenceCount) / report.sentenceCount) * 100).toFixed(2)}%`} |
| Near-duplicate pairs (Jaccard ≥ 0.90) | ${report.nearDuplicatePairs.length} |
| Validation issues | ${report.issues.length} |

## What the validator checks

1. The catalog contains exactly 15 stages with 16 challenges each (240 total).
2. Every challenge passes the Zod schema in \`src/content/types.ts\`.
3. IDs, slugs, and titles are unique.
4. Normalized full texts are unique. Normalization applies NFKC, lowercases, removes punctuation, and collapses whitespace; the stored text is never modified.
5. Sentences are split and compared after the same normalization, so a sentence cannot be reused across exercises.
6. Pairs of challenges whose word-set Jaccard similarity is at or above 0.90 are reported as near-duplicates.
7. Derived fields (character count, word count, estimated duration, difficulty) are computed from the authored text rather than hand-entered.
8. Text has no leading/trailing whitespace and no repeated spaces.

## Result

${issueLines}

## Per-stage figures

| Stage | Title | Exercises | Words | Characters | Required completed | Min final-text accuracy | Min keystroke accuracy |
| --- | --- | --- | --- | --- | --- | --- | --- |
${stageRows}

## Limitations

- Similarity is measured with word-set Jaccard similarity. It catches reused vocabulary but does not prove that two passages express different ideas.
- Sentence comparison is exact after normalization. Paraphrases with different wording are not detected as duplicates.
- The validation is a deterministic authoring check, not a plagiarism scan against external sources.
- "Original" in the content metadata means written for this project. It is not a legal claim about similarity to text outside the repository.
`;

const target = path.resolve(process.cwd(), "CHALLENGE_VALIDATION_REPORT.md");
writeFileSync(target, markdown, "utf8");

console.log(`Wrote ${target}`);
console.log(
  `Challenges: ${report.challengeCount}; sentences: ${report.sentenceCount} (${report.uniqueSentenceCount} unique); issues: ${report.issues.length}`,
);

if (report.issues.length > 0) {
  for (const issue of report.issues) {
    console.error(`[${issue.kind}] ${issue.message}`);
  }
  process.exitCode = 1;
}
