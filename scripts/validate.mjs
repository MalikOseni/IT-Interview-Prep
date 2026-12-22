// Checks the interview and knowledge-quiz banks against their schemas.
import { loadBank } from "./load.mjs";

const { questions, quizzes, errors, unused, meta } = loadBank();

if (unused.length) console.warn(`Note: sources not used by any question: ${unused.join(", ")}`);
if (errors.length) {
  console.error(`${errors.length} problem(s) found:`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

const byLevel = [1, 2, 3].map((l) => questions.filter((q) => q.level === l).length);
const quizByLevel = [1, 2, 3].map((l) => quizzes.filter((q) => q.level === l).length);
console.log(`OK: ${questions.length} interview questions (Foundation ${byLevel[0]}, Practitioner ${byLevel[1]}, Senior ${byLevel[2]}).`);
console.log(`OK: ${quizzes.length} knowledge-quiz questions across ${meta.quizzes?.length ?? 0} quiz set(s) (Foundation ${quizByLevel[0]}, Practitioner ${quizByLevel[1]}, Senior ${quizByLevel[2]}).`);
