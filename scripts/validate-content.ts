import { CHALLENGES, TOTAL_CHARACTERS, TOTAL_WORDS } from "../src/content/catalog";
import { validateCatalog } from "../src/content/validate";

const report = validateCatalog(CHALLENGES);

console.log(`Challenges: ${report.challengeCount}`);
console.log(`Stages: ${report.stageCount}`);
console.log(`Words: ${TOTAL_WORDS}`);
console.log(`Characters: ${TOTAL_CHARACTERS}`);
console.log(
  `Sentences: ${report.sentenceCount} (${report.uniqueSentenceCount} unique)`,
);
console.log(`Near-duplicate pairs: ${report.nearDuplicatePairs.length}`);
console.log(`Issues: ${report.issues.length}`);

for (const issue of report.issues) {
  console.error(`[${issue.kind}] ${issue.message}`);
}

if (report.issues.length > 0) {
  process.exitCode = 1;
}
