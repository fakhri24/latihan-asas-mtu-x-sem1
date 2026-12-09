import { resolveEffectiveViewMode } from "../core/pid-state.js";
import { cloneTemplateElement, qs, qsTemplate, setFormattedLines } from "./dom.js";

/** @typedef {import("../core/types.js").QuestionItem} QuestionItem */
/** @typedef {import("../core/types.js").QuickSolution} QuickSolution */
/** @typedef {import("../core/types.js").PidState} PidState */

/**
 * Mengisi kotak jawaban akhir dan menempatkannya di grid 2x2 atau baris bawah.
 * @param {HTMLElement} canvas
 * @param {HTMLElement} quickWrap
 * @param {HTMLElement} finalBox
 * @param {HTMLElement[]} stepNodes
 * @param {QuickSolution} quickSol
 */
function mountQuickStepsAndFinal(canvas, quickWrap, finalBox, stepNodes, quickSol) {
  const placeFinalInGrid = quickSol.layout === "two-col" && quickSol.steps.length === 3;
  if (placeFinalInGrid) {
    finalBox.dataset.slot = "grid";
    finalBox.setAttribute("role", "listitem");
    canvas.replaceChildren(...stepNodes, finalBox);
  } else {
    finalBox.dataset.slot = "bottom";
    finalBox.removeAttribute("role");
    canvas.replaceChildren(...stepNodes);
    quickWrap.append(finalBox);
  }

  setFormattedLines(qs(finalBox, '[data-ref="pid-final-value"]'), quickSol.finalAnswer);
  const noteEl = qs(finalBox, '[data-ref="pid-final-note"]');
  if (quickSol.finalNote) {
    noteEl.dataset.state = "open";
    setFormattedLines(noteEl, quickSol.finalNote);
  } else {
    noteEl.dataset.state = "closed";
    noteEl.replaceChildren();
  }
}

/**
 * Mengisi panggung Tahap 2 (strip soal ringkas + seluruh langkah Zero-Drift + fallback standar).
 * Dipanggil ulang hanya saat soal, mode tampilan, atau tema berubah agar reveal 0-flicker.
 * @param {HTMLElement} root
 * @param {QuestionItem} q
 * @param {QuickSolution | null} quickSol
 * @param {PidState} state
 */
export function rebuildPidStepsStage(root, q, quickSol, state) {
  const effectiveMode = resolveEffectiveViewMode(quickSol, state.viewMode);
  const trickEl = qs(root, '[data-ref="pid-trick-pill"]');
  const compactEl = qs(root, '[data-ref="pid-compact-prompt"]');

  if (effectiveMode === "quick" && quickSol?.trickTag) {
    trickEl.dataset.state = "open";
    trickEl.textContent = `⚡ ${quickSol.trickTag}`;
  } else {
    trickEl.dataset.state = "closed";
    trickEl.textContent = "";
  }
  const inlinePrompt = q.prompt
    .replace(/\$\$([\s\S]+?)\$\$/g, (_m, inner) => `$${inner.trim()}$`)
    .replace(/\s+/g, " ")
    .trim();
  setFormattedLines(compactEl, inlinePrompt);

  const quickWrap = qs(root, '[data-ref="pid-quick-wrap"]');
  const stdWrap = qs(root, '[data-ref="pid-standard-wrap"]');
  const isQuick = effectiveMode === "quick" && quickSol !== null;
  quickWrap.dataset.state = isQuick ? "open" : "closed";
  stdWrap.dataset.state = isQuick ? "closed" : "open";

  if (!isQuick || !quickSol) {
    setFormattedLines(qs(root, '[data-ref="pid-standard-body"]'), q.solution);
    return;
  }

  setFormattedLines(qs(root, '[data-ref="pid-quick-summary"]'), quickSol.summary);

  const canvas = qs(root, '[data-ref="pid-steps-canvas"]');
  const finalBox = qs(root, '[data-ref="pid-final-box"]');
  canvas.dataset.layout = quickSol.layout ?? "single";
  const tplStep = qsTemplate(root, '[data-ref="tpl-pid-step"]');

  const stepNodes = quickSol.steps.map((step, idx) => {
    const item = cloneTemplateElement(tplStep);
    item.dataset.stepIndex = String(idx + 1);
    item.dataset.state = "hidden";
    qs(item, '[data-ref="step-num"]').textContent = String(idx + 1);
    setFormattedLines(qs(item, '[data-ref="step-label"]'), step.label);
    setFormattedLines(qs(item, '[data-ref="step-math"]'), step.math);
    return item;
  });

  mountQuickStepsAndFinal(canvas, quickWrap, finalBox, stepNodes, quickSol);
}

/**
 * Menentukan status visibilitas Zero-Drift satu langkah berdasarkan indeks aktif.
 * @param {number} stepNo
 * @param {number} shown
 * @returns {"hidden" | "current" | "visible"}
 */
function resolveStepVisualState(stepNo, shown) {
  if (stepNo > shown) return "hidden";
  if (stepNo === shown) return "current";
  return "visible";
}

/**
 * Menyelaraskan visibilitas Zero-Drift (hidden / visible / current) setiap langkah tanpa merender ulang DOM.
 * @param {HTMLElement} root
 * @param {QuickSolution | null} quickSol
 * @param {PidState} state
 */
export function syncPidStepReveal(root, quickSol, state) {
  const effectiveMode = resolveEffectiveViewMode(quickSol, state.viewMode);
  if (effectiveMode !== "quick" || !quickSol) return;

  const shown = state.stage === "steps" ? state.revealedSteps : 0;
  const canvas = qs(root, '[data-ref="pid-steps-canvas"]');

  for (const node of canvas.querySelectorAll('[data-ui="pid-step"][data-step-index]')) {
    if (!(node instanceof HTMLElement)) continue;
    node.dataset.state = resolveStepVisualState(Number(node.dataset.stepIndex ?? 0), shown);
  }

  const finalBox = qs(root, '[data-ref="pid-final-box"]');
  finalBox.dataset.state = shown < quickSol.steps.length + 1 ? "hidden" : "current";
}
