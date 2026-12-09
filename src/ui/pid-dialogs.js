import { CHAPTER_META, TYPE_LABELS } from "../core/types.js";
import {
  cloneTemplateElement,
  qs,
  qsDialog,
  qsTemplate,
  renderMathInContainer,
  setFormattedLines,
} from "./dom.js";
import { renderPidOptionsInto } from "./pid-stage-question.js";

/** @typedef {import("../core/types.js").QuestionItem} QuestionItem */
/** @typedef {import("../core/types.js").QuickSolution} QuickSolution */
/** @typedef {import("../core/types.js").ChapterCode} ChapterCode */

/** @type {readonly ChapterCode[]} */
const CHAPTER_ORDER = Object.freeze(["bab1", "bab4", "bab7", "bab5"]);

/**
 * Merakit satu tombol nomor pada dialog Grid Lompat 1–40.
 * @param {HTMLTemplateElement} tplBtn
 * @param {QuestionItem} q
 * @param {number} idx
 * @param {number} activeIndex
 * @param {boolean} hasTrick
 * @returns {HTMLElement}
 */
function buildGridButton(tplBtn, q, idx, activeIndex, hasTrick) {
  const btn = cloneTemplateElement(tplBtn);
  const isActive = idx === activeIndex;
  btn.dataset.index = String(idx);
  btn.dataset.state = isActive ? "active" : "idle";
  btn.setAttribute("aria-pressed", isActive ? "true" : "false");
  btn.title = `#${q.number} ${q.topic}`;
  qs(btn, '[data-ref="grid-num"]').textContent = String(q.number);
  qs(btn, '[data-ref="grid-trick"]').dataset.state = hasTrick ? "open" : "closed";
  return btn;
}

/**
 * Mengisi dialog Grid Lompat Nomor 1–40 terkelompok per 4 Bab dengan penanda Trik Cepat.
 * @param {HTMLElement} root
 * @param {readonly QuestionItem[]} questions
 * @param {Readonly<Record<string, QuickSolution>>} quickById
 * @param {number} activeIndex
 */
export function populatePidGridDialog(root, questions, quickById, activeIndex) {
  const container = qs(root, '[data-ref="pid-grid-chapters"]');
  const tplBtn = qsTemplate(root, '[data-ref="tpl-pid-grid-btn"]');

  const sections = CHAPTER_ORDER.map((chCode) => {
    const meta = CHAPTER_META[chCode];
    const sec = document.createElement("section");
    sec.dataset.ui = "pid-grid-group";

    const heading = document.createElement("h3");
    heading.dataset.ui = "pid-grid-heading";
    heading.textContent = `${meta.badge} — ${meta.title}`;

    const grid = document.createElement("div");
    grid.dataset.ui = "pid-grid-buttons";

    const buttons = questions
      .map((q, idx) => ({ q, idx }))
      .filter(({ q }) => q.chapter === chCode)
      .map(({ q, idx }) =>
        buildGridButton(tplBtn, q, idx, activeIndex, Boolean(quickById[q.id]?.trickTag)),
      );

    grid.replaceChildren(...buttons);
    sec.replaceChildren(heading, grid);
    return sec;
  });

  container.replaceChildren(...sections);
}

/**
 * Membuka dialog Intip Soal Penuh (stimulus + prompt + opsi lengkap) saat di Tahap Pembahasan.
 * @param {HTMLElement} root
 * @param {QuestionItem} q
 * @param {"light" | "dark"} theme
 */
export function openPidPeekDialog(root, q, theme) {
  const dialog = qsDialog(root, '[data-ref="pid-peek-dialog"]');
  qs(dialog, '[data-ref="pid-peek-heading"]').textContent =
    `Soal #${q.number} · ${CHAPTER_META[q.chapter].badge} · ${TYPE_LABELS[q.type]}`;

  const body = qs(dialog, '[data-ref="pid-peek-body"]');
  /** @type {HTMLElement[]} */
  const parts = [];

  if (q.stimulus) {
    const stim = document.createElement("div");
    stim.dataset.ui = "pid-peek-stimulus";
    const stTitle = document.createElement("p");
    stTitle.dataset.ui = "pid-peek-stim-title";
    stTitle.textContent = q.stimulus.title;
    const stText = document.createElement("div");
    setFormattedLines(stText, q.stimulus.text);
    stim.replaceChildren(stTitle, stText);
    parts.push(stim);
  }

  const promptEl = document.createElement("div");
  promptEl.dataset.ui = "pid-peek-prompt";
  setFormattedLines(promptEl, q.prompt);
  parts.push(promptEl);

  const optsEl = document.createElement("div");
  optsEl.dataset.ui = "pid-peek-options";
  renderPidOptionsInto(root, optsEl, q);
  parts.push(optsEl);

  body.replaceChildren(...parts);
  renderMathInContainer(body, theme);
  if (!dialog.open) dialog.showModal();
}

/**
 * Mengaktifkan light-dismiss fallback untuk <dialog closedby="any"> pada browser tanpa closedBy.
 * @param {HTMLElement} root
 * @param {AbortSignal} signal
 */
export function attachDialogBackdropFallback(root, signal) {
  if ("closedBy" in HTMLDialogElement.prototype) return;

  /**
   * @param {PointerEvent} e
   * @param {HTMLDialogElement} dlg
   */
  const isOutside = (e, dlg) => {
    const r = dlg.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };

  for (const dlg of root.querySelectorAll('dialog[closedby="any"]')) {
    if (!(dlg instanceof HTMLDialogElement)) continue;
    let pressedOutside = false;
    dlg.addEventListener(
      "pointerdown",
      (e) => {
        pressedOutside = isOutside(e, dlg);
      },
      { signal },
    );
    dlg.addEventListener(
      "pointerup",
      (e) => {
        if (pressedOutside && isOutside(e, dlg)) dlg.close();
      },
      { signal },
    );
  }
}
