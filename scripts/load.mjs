// Loads and validates the question bank. Used by validate.mjs and build.mjs.
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const readJson = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));

const REQUIRED = ["id", "level", "question", "tests", "keyPoints", "answer", "eli10", "inPractice", "pitfalls", "followUps", "sources"];
const UNSOURCED_OK = new Set(["beh", "fit"]);

export function loadBank() {
  const meta = readJson("data/meta.json");
  const sources = readJson("data/sources.json");
  const questions = [];
  const errors = [];
  const ids = new Set();

  for (const cat of meta.categories) {
    const list = readJson(`data/questions/${cat.file}`);
    if (!Array.isArray(list)) { errors.push(`${cat.file}: must be an array`); continue; }
    for (const q of list) {
      const where = `${cat.file} ${q.id ?? "(no id)"}`;
      for (const f of REQUIRED) if (!(f in q)) errors.push(`${where}: missing field '${f}'`);
      if (ids.has(q.id)) errors.push(`${where}: duplicate id`);
      ids.add(q.id);
      if (![1, 2, 3].includes(q.level)) errors.push(`${where}: level must be 1, 2 or 3`);
      for (const f of ["keyPoints", "pitfalls", "followUps", "sources"]) {
        if (!Array.isArray(q[f])) errors.push(`${where}: '${f}' must be an array`);
      }
      if (Array.isArray(q.keyPoints) && q.keyPoints.length < 3) errors.push(`${where}: needs at least 3 key points`);
      for (const s of q.sources ?? []) if (!sources[s]) errors.push(`${where}: unknown source '${s}'`);
      if (!UNSOURCED_OK.has(cat.key) && (q.sources ?? []).length === 0) errors.push(`${where}: technical questions need at least one source`);
      for (const f of ["question", "answer", "eli10", "inPractice"]) {
        if (typeof q[f] === "string" && q[f].includes("\u2014")) errors.push(`${where}: '${f}' contains an em dash; use plain punctuation`);
      }
      questions.push({ ...q, category: cat.key });
    }
  }

  const used = new Set(questions.flatMap((q) => q.sources));
  const unused = Object.keys(sources).filter((s) => !used.has(s));
  return { meta, sources, questions, errors, unused };
}
