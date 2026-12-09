import { getQuickSolution } from "../core/quick-solutions/index.js";
import { qs, renderMathInContainer, setFormattedLines } from "./dom.js";

/** @typedef {import("../core/types.js").QuestionItem} QuestionItem */
/** @typedef {import("../core/types.js").QuickSolution} QuickSolution */
/** @typedef {import("../core/types.js").AppState} AppState */

/**
 * Membangun satu baris langkah Cara Cepat aman via DOM (bebas innerHTML & classList).
 * @param {import("../core/types.js").QuickStep} step
 * @param {number} idx
 * @returns {HTMLElement}
 */
function buildQuickStepNode(step, idx) {
  const item = document.createElement("li");
  item.dataset.ui = "quick-step-item";

  const head = document.createElement("div");
  head.dataset.ui = "quick-step-head";

  const num = document.createElement("span");
  num.dataset.ui = "quick-step-num";
  num.textContent = String(idx + 1);

  const label = document.createElement("div");
  label.dataset.ui = "quick-step-label";
  setFormattedLines(label, step.label);

  head.replaceChildren(num, label);

  const math = document.createElement("div");
  math.dataset.ui = "quick-step-math";
  setFormattedLines(math, step.math);

  item.replaceChildren(head, math);
  return item;
}

/**
 * Mengisi kontainer Pembahasan Versi Singkat / Cara Cepat di dalam kartu soal portal siswa.
 * @param {HTMLElement} panelEl
 * @param {QuickSolution | null} quickSol
 */
export function populateQuickSolutionPanel(panelEl, quickSol) {
  if (!quickSol) {
    panelEl.replaceChildren();
    return;
  }

  /** @type {HTMLElement[]} */
  const children = [];

  if (quickSol.trickTag) {
    const badge = document.createElement("p");
    badge.dataset.ui = "quick-trick-badge";
    badge.textContent = `⚡ ${quickSol.trickTag}`;
    children.push(badge);
  }

  const summary = document.createElement("div");
  summary.dataset.ui = "quick-summary";
  setFormattedLines(summary, quickSol.summary);
  children.push(summary);

  const list = document.createElement("ol");
  list.dataset.ui = "quick-step-list";
  list.replaceChildren(...quickSol.steps.map((step, idx) => buildQuickStepNode(step, idx)));
  children.push(list);

  const finalBox = document.createElement("div");
  finalBox.dataset.ui = "quick-final-box";
  const finalTitle = document.createElement("span");
  finalTitle.dataset.ui = "quick-final-label";
  finalTitle.textContent = "Jawaban Cepat:";
  const finalVal = document.createElement("div");
  finalVal.dataset.ui = "quick-final-val";
  setFormattedLines(finalVal, quickSol.finalAnswer);
  finalBox.replaceChildren(finalTitle, finalVal);
  children.push(finalBox);

  if (quickSol.finalNote) {
    const note = document.createElement("div");
    note.dataset.ui = "quick-final-note";
    setFormattedLines(note, quickSol.finalNote);
    children.push(note);
  }

  panelEl.replaceChildren(...children);
}

/**
 * Menyelaraskan tab Pembahasan Standar vs Cara Cepat CBT pada kartu soal.
 * @param {HTMLElement} card
 * @param {QuestionItem} q
 * @param {AppState} state
 */
export function syncSolutionViewTabs(card, q, state) {
  const quickSol = getQuickSolution(q.id);
  const tabsEl = qs(card, '[data-ref="q-sol-tabs"]');
  const stdPanel = qs(card, '[data-ref="q-solution-standard"]');
  const quickPanel = qs(card, '[data-ref="q-solution-quick"]');

  if (!quickSol) {
    tabsEl.dataset.state = "closed";
    stdPanel.dataset.state = "open";
    quickPanel.dataset.state = "closed";
    return;
  }

  tabsEl.dataset.state = "open";
  const activeTab = state.solutionView[q.id] === "quick" ? "quick" : "standard";
  stdPanel.dataset.state = activeTab === "standard" ? "open" : "closed";
  quickPanel.dataset.state = activeTab === "quick" ? "open" : "closed";

  for (const btn of tabsEl.querySelectorAll('[data-action="set-solution-view"]')) {
    if (!(btn instanceof HTMLElement)) continue;
    const isActive = btn.dataset.tab === activeTab;
    btn.dataset.state = isActive ? "active" : "inactive";
    btn.setAttribute("aria-pressed", isActive ? "true" : "false");
  }
}

/**
 * Merender ulang seluruh panel Cara Cepat yang terpasang saat tema Light/Dark berganti.
 * @param {HTMLElement} listEl
 * @param {"light" | "dark"} theme
 */
export function refreshQuickPanelsForTheme(listEl, theme) {
  for (const card of listEl.querySelectorAll('[data-ui="question-card"]')) {
    if (!(card instanceof HTMLElement)) continue;
    const qid = card.dataset.id ?? "";
    const quickSol = getQuickSolution(qid);
    if (!quickSol) continue;
    const quickPanel = qs(card, '[data-ref="q-solution-quick"]');
    populateQuickSolutionPanel(quickPanel, quickSol);
    renderMathInContainer(quickPanel, theme);
  }
}
