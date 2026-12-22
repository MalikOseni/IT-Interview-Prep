// Loads and validates the interview question bank and objective knowledge quizzes.
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const readJson = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));

const REQUIRED = ["id", "level", "question", "tests", "keyPoints", "answer", "eli10", "inPractice", "pitfalls", "followUps", "sources"];
const QUIZ_REQUIRED = ["id", "level", "area", "type", "question", "options", "correct", "hint", "explanation", "sources"];
const UNSOURCED_OK = new Set(["beh", "fit"]);

export function loadBank() {
  const meta = readJson("data/meta.json");
  const sources = readJson("data/sources.json");
  const questions = [];
  const quizzes = [];
  const errors = [];
  const ids = new Set();
  const quizIds = new Set();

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

  for (const set of meta.quizzes ?? []) {
    const list = readJson(`data/quizzes/${set.file}`);
    if (!Array.isArray(list)) { errors.push(`${set.file}: quiz set must be an array`); continue; }
    for (const q of list) {
      const where = `${set.file} ${q.id ?? "(no id)"}`;
      for (const f of QUIZ_REQUIRED) if (!(f in q)) errors.push(`${where}: missing field '${f}'`);
      if (quizIds.has(q.id)) errors.push(`${where}: duplicate quiz id`);
      quizIds.add(q.id);
      if (![1, 2, 3].includes(q.level)) errors.push(`${where}: level must be 1, 2 or 3`);
      if (!["single", "multi", "true-false"].includes(q.type)) errors.push(`${where}: type must be single, multi or true-false`);
      if (!Array.isArray(q.options)) errors.push(`${where}: options must be an array`);
      else {
        const expected = q.type === "true-false" ? 2 : 4;
        if (q.options.length !== expected) errors.push(`${where}: ${q.type} questions need exactly ${expected} options`);
        const values = q.options.map(o => o.value);
        if (new Set(values).size !== values.length) errors.push(`${where}: option values must be unique`);
        for (const [i, o] of q.options.entries()) {
          if (!o.value || !o.label || !o.feedback) errors.push(`${where}: option ${i + 1} needs value, label and feedback`);
        }
      }
      if (!Array.isArray(q.correct)) errors.push(`${where}: correct must be an array`);
      else {
        const min = q.type === "multi" ? 2 : 1;
        const max = q.type === "multi" ? (q.options?.length ?? 0) - 1 : 1;
        if (q.correct.length < min || q.correct.length > max) errors.push(`${where}: invalid number of correct options for ${q.type}`);
        for (const value of q.correct) if (!(q.options ?? []).some(o => o.value === value)) errors.push(`${where}: correct option '${value}' does not exist`);
      }
      for (const f of ["sources"]) if (!Array.isArray(q[f])) errors.push(`${where}: '${f}' must be an array`);
      for (const s of q.sources ?? []) if (!sources[s]) errors.push(`${where}: unknown source '${s}'`);
      if (!(q.sources ?? []).length) errors.push(`${where}: quiz questions need at least one source`);
      for (const f of ["question", "area", "hint", "explanation"]) {
        if (typeof q[f] !== "string" || !q[f].trim()) errors.push(`${where}: '${f}' must be non-empty text`);
        else if (q[f].includes("\u2014")) errors.push(`${where}: '${f}' contains an em dash; use plain punctuation`);
      }
      quizzes.push({ ...q, quizSet: set.key });
    }
  }

  const used = new Set([...questions, ...quizzes].flatMap((q) => q.sources));
  const unused = Object.keys(sources).filter((s) => !used.has(s));
  return { meta, sources, questions, quizzes, errors, unused };
}
