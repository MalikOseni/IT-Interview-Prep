# Contributing

Thanks for helping make this a better resource. The bar is simple: every answer should be accurate, sourced, and something a real interviewer would be glad to hear.

## Where things live

| Path | What it holds |
|---|---|
| `data/questions/*.json` | The questions, one file per topic |
| `data/sources.json` | Every source, referenced by short id |
| `data/meta.json` | Topic, level and quiz-set names |\n| `data/quizzes/*.json` | Objective knowledge assessments |
| `docs/` | Generated guides. Don't edit by hand |
| `site/data.js` | Generated data for the trainer. Don't edit by hand |\n| `site/quizzes.js` | Generated objective quiz data. Don't edit by hand |

## Question format

```json
{
  "id": "net-07",
  "level": 2,
  "question": "The question as an interviewer would ask it",
  "tests": "One line on what the interviewer is really checking",
  "keyPoints": ["At least three points an interviewer listens for"],
  "answer": "A model answer in plain spoken English. Use \n\n between paragraphs.",
  "eli10": "An analogy a 10-year-old would understand.",
  "inPractice": "How this works in real environments, ideally tied to the sources.",
  "pitfalls": ["Common mistakes"],
  "followUps": ["Likely follow-up questions"],
  "sources": ["rfc2131"]
}
```

**Levels:** 1 Foundation, 2 Practitioner, 3 Senior.

## Quiz format\n\nQuiz sets are registered in `data/meta.json` and stored in `data/quizzes/<set>.json`. Each question has an `id`, `level` (1 Foundation, 2 Practitioner, 3 Senior), `area`, `type` (`single`, `multi`, or `true-false`), `question`, four options (two for true/false) with individual feedback, a `correct` array, a `hint`, an `explanation`, and at least one source id. Keep distractors plausible and ensure feedback explains why each option is right or wrong.\n\n## Sourcing rules

1. Technical questions need at least one source. Behavioural and fit questions don't.
2. Prefer primary sources: vendor documentation (Microsoft Learn, Apple, Jamf), IETF RFCs, NIST, and official man pages. Avoid blogs and forums as sources.
3. Add new sources to `data/sources.json` with a short id, title, publisher and URL.
4. Only put claims in `inPractice` that the cited source supports.

## Writing style

- Write answers the way you'd say them out loud, in short paragraphs.
- Plain English. No em dashes.
- Behavioural answers must be clearly illustrative and start with a note saying so. Don't use real people, employers or clients.

## Before you open a pull request

```bash
node scripts/validate.mjs
node scripts/build.mjs
```

Commit the regenerated `docs/`, `site/data.js` and `site/quizzes.js` along with your data changes. CI checks the schema, that generated files are up to date, and that every link still works.
