// Checks every question against the schema. Exits non-zero on any error.
import { loadBank } from "./load.mjs";

const { questions, errors, unused } = loadBank();

if (unused.length) console.warn(`Note: sources not used by any question: ${unused.join(", ")}`);
if (errors.length) {
  console.error(`${errors.length} problem(s) found:`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

const byLevel = [1, 2, 3].map((l) => questions.filter((q) => q.level === l).length);
console.log(`OK: ${questions.length} questions (Foundation ${byLevel[0]}, Practitioner ${byLevel[1]}, Senior ${byLevel[2]}).`);
