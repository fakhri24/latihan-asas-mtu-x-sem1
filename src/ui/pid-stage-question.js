import { cloneTemplateElement, qs, qsTemplate, setFormattedLines } from "./dom.js";

/** @typedef {import("../core/types.js").QuestionItem} QuestionItem */

/**
 * Menghitung panjang karakter bersih suatu teks rumus untuk memilih jumlah kolom opsi optimal.
 * @param {string} raw
 * @returns {number}
 */
function measureCleanLength(raw) {
  return raw
    .replaceAll("$", "")
    .replace(/[\\](dfrac|frac|sqrt|left|right|cdot|times|text|begin|end|cases)\b/g, " ")
    .replace(/[{}^_\\]/g, "")
    .replace(/\s+/g, " ")
    .trim().length;
}

/**
 * Menentukan jumlah kolom opsi PG/PGK agar hemat tinggi layar 16:9 tanpa scroll.
 * @param {QuestionItem} q
 * @returns {"1" | "2" | "3"}
 */
export function pickPidOptionCols(q) {
  if (q.type === "mtf" || q.type === "short") return "1";
  const vals = Object.values(q.options ?? {});
  const hasCases = vals.some((v) => v.includes("\\begin{cases}"));
  if (hasCases) return "2";
  const maxLen = Math.max(0, ...vals.map(measureCleanLength));
  if (q.type === "pgk") return maxLen > 32 ? "1" : "2";
  if (maxLen <= 14) return "3";
  if (maxLen <= 34) return "2";
  return "1";
}

/**
 * Menentukan kepadatan tipografi Tahap 1 agar soal cerita, piecewise, atau MTF muat 1 layar.
 * @param {QuestionItem} q
 * @returns {"normal" | "compact"}
 */
export function pickPidQuestionDensity(q) {
  const vals = Object.values(q.options ?? {});
  const hasCases = vals.some((v) => v.includes("\\begin{cases}"));
  const promptLen = measureCleanLength(q.prompt);
  const stimLen = q.stimulus ? measureCleanLength(q.stimulus.text) : 0;
  if (q.stimulus || hasCases || q.type === "mtf") return "compact";
  if (promptLen + stimLen > 145) return "compact";
  return "normal";
}

/**
 * Merakit daftar opsi jawaban (PG, PGK, MTF, atau target Isian Singkat) ke dalam kontainer.
 * @param {HTMLElement} root
 * @param {HTMLElement} mountEl
 * @param {QuestionItem} q
 */
export function renderPidOptionsInto(root, mountEl, q) {
  const hasCases = Object.values(q.options ?? {}).some((v) => v.includes("\\begin{cases}"));
  mountEl.dataset.cols = pickPidOptionCols(q);
  mountEl.dataset.hasCases = hasCases ? "true" : "false";

  if (q.type === "pg" || q.type === "pgk") {
    const tpl = qsTemplate(root, '[data-ref="tpl-pid-choice"]');
    const keys = Object.keys(q.options ?? {});
    const nodes = keys.map((key) => {
      const card = cloneTemplateElement(tpl);
      qs(card, '[data-ref="choice-key"]').textContent = key;
      setFormattedLines(qs(card, '[data-ref="choice-text"]'), q.options?.[key] ?? "");
      return card;
    });
    mountEl.replaceChildren(...nodes);
    return;
  }

  if (q.type === "mtf") {
    const tpl = qsTemplate(root, '[data-ref="tpl-pid-mtf-row"]');
    const nodes = (q.statements ?? []).map((stmt, idx) => {
      const row = cloneTemplateElement(tpl);
      qs(row, '[data-ref="mtf-num"]').textContent = String(idx + 1);
      setFormattedLines(qs(row, '[data-ref="mtf-text"]'), stmt);
      return row;
    });
    mountEl.replaceChildren(...nodes);
    return;
  }

  const box = document.createElement("div");
  box.dataset.ui = "pid-short-prompt";
  const unitHint = q.unitLabel ? ` (satuan: ${q.unitLabel})` : "";
  box.textContent = `Isian Singkat Bilangan Bulat${unitHint} · Ketik/jawab angka bulat langsung`;
  mountEl.replaceChildren(box);
}

/**
 * Mengisi panggung Tahap 1 (Soal Penuh) dengan stimulus, prompt raksasa, dan opsi hemat tinggi.
 * @param {HTMLElement} root
 * @param {QuestionItem} q
 */
export function renderPidQuestionStage(root, q) {
  const stageEl = qs(root, '[data-ref="pid-question-stage"]');
  stageEl.dataset.density = pickPidQuestionDensity(q);

  const stimBox = qs(stageEl, '[data-ref="pid-q-stimulus"]');
  if (q.stimulus) {
    stimBox.dataset.state = "open";
    qs(stimBox, '[data-ref="pid-q-stim-title"]').textContent = q.stimulus.title;
    setFormattedLines(qs(stimBox, '[data-ref="pid-q-stim-text"]'), q.stimulus.text);
  } else {
    stimBox.dataset.state = "closed";
  }

  setFormattedLines(qs(stageEl, '[data-ref="pid-q-prompt"]'), q.prompt);
  renderPidOptionsInto(root, qs(stageEl, '[data-ref="pid-q-options"]'), q);
}
