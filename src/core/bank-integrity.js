/** @typedef {import("./types.js").QuestionItem} QuestionItem */
/** @typedef {import("./types.js").QuickSolution} QuickSolution */

const FORBIDDEN_ARROW_UNICODE = String.fromCodePoint(0x21d2);
const FORBIDDEN_LATEX_BS = String.fromCharCode(92);

/**
 * Memeriksa apakah teks mengandung tag HTML atau simbol/delimiter LaTeX terlarang.
 * @param {string} combined
 * @returns {boolean}
 */
function hasForbiddenMarkupOrLatex(combined) {
  if (/<[a-z][\s\S]*>/i.test(combined)) return true;
  if (combined.includes(FORBIDDEN_ARROW_UNICODE)) return true;
  if (combined.includes(`${FORBIDDEN_LATEX_BS}Rightarrow`)) return true;
  if (combined.includes(`${FORBIDDEN_LATEX_BS}implies`)) return true;
  if (combined.includes(`${FORBIDDEN_LATEX_BS}(`)) return true;
  return combined.includes(`${FORBIDDEN_LATEX_BS}[`);
}

/**
 * Memeriksa kelayakan isi satu paket 40 soal terhadap kuota, ID, dan aturan LaTeX.
 * @param {readonly QuestionItem[]} questions
 * @returns {{ ok: boolean, errors: string[] }}
 */
export function validateBankIntegrity(questions) {
  /** @type {string[]} */
  const errors = [];
  if (questions.length !== 40) {
    errors.push(`Jumlah soal harus 40, ditemukan ${questions.length}.`);
  }
  const seenIds = new Set();
  const seenNumbers = new Set();

  for (const q of questions) {
    if (seenIds.has(q.id)) errors.push(`ID duplikat: ${q.id}`);
    seenIds.add(q.id);
    if (seenNumbers.has(q.number)) errors.push(`Nomor duplikat: ${q.number}`);
    seenNumbers.add(q.number);

    const combined = `${q.prompt} ${q.hint} ${q.solution}`;
    if (hasForbiddenMarkupOrLatex(combined)) {
      errors.push(`Markup atau delimiter terlarang pada soal #${q.number}`);
    }
  }
  return { ok: errors.length === 0, errors };
}

/**
 * Memvalidasi satu entri Cara Cepat untuk satu soal.
 * @param {QuestionItem} q
 * @param {QuickSolution | undefined} item
 * @param {string[]} errors
 */
function validateSingleQuickItem(q, item, errors) {
  if (!item) {
    errors.push(`Cara Cepat hilang untuk soal #${q.number} (${q.id})`);
    return;
  }
  if (!item.summary.trim() || !item.finalAnswer.trim()) {
    errors.push(`Ringkasan atau jawaban akhir kosong pada ${q.id}`);
  }
  if (item.steps.length < 2 || item.steps.length > 4) {
    errors.push(`Jumlah langkah Cara Cepat harus 2–4 pada ${q.id}, ditemukan ${item.steps.length}`);
  }
  const textParts = [
    item.trickTag ?? "",
    item.summary,
    item.finalAnswer,
    item.finalNote ?? "",
    ...item.steps.flatMap((step) => [step.label, step.math]),
  ];
  if (hasForbiddenMarkupOrLatex(textParts.join(" "))) {
    errors.push(`Markup atau delimiter terlarang pada Cara Cepat ${q.id}`);
  }
}

/**
 * Memeriksa kelengkapan dan kebersihan 40 Pembahasan Versi Singkat / Cara Cepat.
 * @param {readonly QuestionItem[]} questions
 * @param {Readonly<Record<string, QuickSolution>>} quickById
 * @returns {{ ok: boolean, errors: string[] }}
 */
export function validateQuickSolutionsIntegrity(questions, quickById) {
  /** @type {string[]} */
  const errors = [];
  for (const q of questions) {
    validateSingleQuickItem(q, quickById[q.id], errors);
  }
  return { ok: errors.length === 0, errors };
}
