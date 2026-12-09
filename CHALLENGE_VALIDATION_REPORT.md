# Challenge validation report

Generated on 2026-12-09 by `npm run report:content` (source: `src/content/validate.ts`).

## Summary

| Check | Result |
| --- | --- |
| Challenges | 240 |
| Stages | 15 |
| Exercises per stage | 16 |
| Total words | 3,382 |
| Total characters (grapheme clusters) | 18,764 |
| Sentences | 348 |
| Unique normalized sentences | 348 |
| Duplicate sentence ratio | 0.00% |
| Near-duplicate pairs (Jaccard ≥ 0.90) | 0 |
| Validation issues | 0 |

## What the validator checks

1. The catalog contains exactly 15 stages with 16 challenges each (240 total).
2. Every challenge passes the Zod schema in `src/content/types.ts`.
3. IDs, slugs, and titles are unique.
4. Normalized full texts are unique. Normalization applies NFKC, lowercases, removes punctuation, and collapses whitespace; the stored text is never modified.
5. Sentences are split and compared after the same normalization, so a sentence cannot be reused across exercises.
6. Pairs of challenges whose word-set Jaccard similarity is at or above 0.90 are reported as near-duplicates.
7. Derived fields (character count, word count, estimated duration, difficulty) are computed from the authored text rather than hand-entered.
8. Text has no leading/trailing whitespace and no repeated spaces.

## Result

No issues were reported by the validator.

## Per-stage figures

| Stage | Title | Exercises | Words | Characters | Required completed | Min final-text accuracy | Min keystroke accuracy |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | Home-row foundations | 16 | 69 | 261 | 5 | 95% | 90% |
| 02 | Home-row mastery | 16 | 74 | 314 | 5 | 95% | 90% |
| 03 | Upper-row keys | 16 | 87 | 424 | 5 | 95% | 90% |
| 04 | Lower-row keys | 16 | 98 | 534 | 5 | 95% | 90% |
| 05 | Complete alphabet | 16 | 133 | 759 | 5 | 95% | 90% |
| 06 | Common phrases | 16 | 102 | 540 | 5 | 95% | 90% |
| 07 | Capitalization | 16 | 114 | 665 | 5 | 95% | 90% |
| 08 | Punctuation | 16 | 132 | 750 | 5 | 95% | 90% |
| 09 | Numbers | 16 | 126 | 631 | 5 | 95% | 90% |
| 10 | Special symbols | 16 | 127 | 582 | 5 | 95% | 90% |
| 11 | Sentence typing | 16 | 172 | 974 | 5 | 95% | 90% |
| 12 | Paragraph typing | 16 | 655 | 3,790 | 5 | 95% | 90% |
| 13 | Practical typing | 16 | 321 | 1,753 | 5 | 95% | 90% |
| 14 | Advanced typing | 16 | 344 | 2,133 | 5 | 95% | 90% |
| 15 | Expert practice | 16 | 828 | 4,654 | 5 | 95% | 90% |

## Limitations

- Similarity is measured with word-set Jaccard similarity. It catches reused vocabulary but does not prove that two passages express different ideas.
- Sentence comparison is exact after normalization. Paraphrases with different wording are not detected as duplicates.
- The validation is a deterministic authoring check, not a plagiarism scan against external sources.
- "Original" in the content metadata means written for this project. It is not a legal claim about similarity to text outside the repository.
