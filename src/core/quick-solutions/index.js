import { BAB1_QUICK_A } from "./bab1-quick-a.js";
import { BAB1_QUICK_B } from "./bab1-quick-b.js";
import { BAB4_QUICK_A } from "./bab4-quick-a.js";
import { BAB4_QUICK_B } from "./bab4-quick-b.js";
import { BAB5_QUICK_A } from "./bab5-quick-a.js";
import { BAB5_QUICK_B } from "./bab5-quick-b.js";
import { BAB7_QUICK_A } from "./bab7-quick-a.js";
import { BAB7_QUICK_B } from "./bab7-quick-b.js";

/** @typedef {import("../types.js").QuickSolution} QuickSolution */

/** @type {readonly QuickSolution[]} */
export const QUICK_SOLUTIONS_LIST = Object.freeze([
  ...BAB1_QUICK_A,
  ...BAB1_QUICK_B,
  ...BAB4_QUICK_A,
  ...BAB4_QUICK_B,
  ...BAB7_QUICK_A,
  ...BAB7_QUICK_B,
  ...BAB5_QUICK_A,
  ...BAB5_QUICK_B,
]);

/** @type {Readonly<Record<string, QuickSolution>>} */
export const QUICK_SOLUTIONS_BY_ID = Object.freeze(
  Object.fromEntries(QUICK_SOLUTIONS_LIST.map((item) => [item.questionId, item])),
);

/**
 * Mengambil pembahasan versi singkat / cara cepat untuk ID soal tertentu jika tersedia.
 * @param {string} questionId
 * @returns {QuickSolution | null}
 */
export function getQuickSolution(questionId) {
  return QUICK_SOLUTIONS_BY_ID[questionId] ?? null;
}
