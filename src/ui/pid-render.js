import {
  PID_FONT_MAX,
  PID_FONT_MIN,
  getTotalSteps,
  resolveEffectiveViewMode,
} from "../core/pid-state.js";
import { CHAPTER_META, TYPE_LABELS } from "../core/types.js";
import { qs, renderMathInContainer } from "./dom.js";
import { renderPidQuestionStage } from "./pid-stage-question.js";
import { rebuildPidStepsStage, syncPidStepReveal } from "./pid-stage-steps.js";

/** @typedef {import("../core/types.js").QuestionItem} QuestionItem */
/** @typedef {import("../core/types.js").QuickSolution} QuickSolution */
/** @typedef {import("../core/types.js").PidState} PidState */

/**
 * Merender indikator tahap (Soal + titik langkah 1..N) di bagian tengah Top Bar.
 * @param {HTMLElement} root
 * @param {PidState} state
 * @param {number} totalSteps
 */
function renderStepDots(root, state, totalSteps) {
  const dotsEl = qs(root, '[data-ref="pid-step-dots"]');
  const nodes = [];

  const qDot = document.createElement("span");
  qDot.dataset.ui = "pid-dot-label";
  qDot.dataset.state = state.stage === "question" ? "active" : "done";
  qDot.textContent = "Soal";
  nodes.push(qDot);

  for (let i = 1; i <= totalSteps; i++) {
    const dot = document.createElement("span");
    dot.dataset.ui = "pid-dot";
    if (state.stage !== "steps" || i > state.revealedSteps) {
      dot.dataset.state = "idle";
    } else if (i === state.revealedSteps) {
      dot.dataset.state = "active";
    } else {
      dot.dataset.state = "done";
    }
    nodes.push(dot);
  }

  const label = document.createElement("span");
  label.dataset.ui = "pid-step-caption";
  label.textContent =
    state.stage === "question" ? "Tahap Soal" : `Langkah ${state.revealedSteps} / ${totalSteps}`;
  nodes.push(label);

  dotsEl.replaceChildren(...nodes);

  const cornerDots = root.querySelector('[data-ref="pid-corner-dots"]');
  if (cornerDots instanceof HTMLElement) {
    cornerDots.replaceChildren(...nodes.map((node) => node.cloneNode(true)));
  }
}

/** @param {PidState} state @param {number} totalSteps @param {number} totalQuestions */
function resolveNextLabel(state, totalSteps, totalQuestions) {
  if (state.stage === "question") return "Pembahasan ›";
  if (state.revealedSteps < totalSteps) return "Langkah Lanjut ›";
  return state.index < totalQuestions - 1 ? "Soal Berikut ›" : "Selesai ✓";
}

/** @param {HTMLElement} root @param {PidState} state */
function syncStudioSwitch(root, state) {
  const studioSwitch = root.querySelector('[data-ref="pid-studio-switch"]');
  if (!(studioSwitch instanceof HTMLElement)) return;
  studioSwitch.dataset.state = state.studioAvailable ? "open" : "closed";
  for (const btn of studioSwitch.querySelectorAll('[data-action="pid-set-dataset"]')) {
    if (!(btn instanceof HTMLElement)) continue;
    const active = btn.dataset.dataset === state.dataset;
    btn.dataset.state = active ? "active" : "inactive";
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  }
}

/** @param {HTMLElement} root @param {PidState} state @param {boolean} hasQuick @param {"quick" | "standard"} mode */
function syncDockMeta(root, state, hasQuick, mode) {
  const viewBtn = qs(root, '[data-ref="pid-btn-view"]');
  viewBtn.textContent = mode === "quick" ? "Mode: Cara Cepat (V)" : "Mode: Standar (V)";
  if (viewBtn instanceof HTMLButtonElement) viewBtn.disabled = !hasQuick;

  qs(root, '[data-ref="pid-scale-readout"]').textContent = `${state.fontScale}%`;
  const downBtn = qs(root, '[data-ref="pid-btn-font-down"]');
  const upBtn = qs(root, '[data-ref="pid-btn-font-up"]');
  if (downBtn instanceof HTMLButtonElement) downBtn.disabled = state.fontScale <= PID_FONT_MIN;
  if (upBtn instanceof HTMLButtonElement) upBtn.disabled = state.fontScale >= PID_FONT_MAX;
}

/**
 * Menyelaraskan teks & status tombol bilah kontrol bawah dan top bar.
 * @param {HTMLElement} root
 * @param {PidState} state
 * @param {QuestionItem} q
 * @param {QuickSolution | null} quickSol
 * @param {number} totalQuestions
 */
function syncChromeControls(root, state, q, quickSol, totalQuestions) {
  const totalSteps = getTotalSteps(quickSol, state.viewMode);
  const effectiveMode = resolveEffectiveViewMode(quickSol, state.viewMode);
  const numStr = String(q.number).padStart(2, "0");

  qs(root, '[data-ref="pid-num-pill"]').textContent =
    `#${numStr} / ${totalQuestions} · ${CHAPTER_META[q.chapter].badge} · ${TYPE_LABELS[q.type]}`;
  qs(root, '[data-ref="pid-topic-chip"]').textContent = q.topic;
  const cornerMenu = root.querySelector('[data-ref="pid-corner-menu"]');
  if (cornerMenu instanceof HTMLElement) {
    cornerMenu.textContent = `#${numStr} / ${totalQuestions} · Menu`;
  }

  const themeBtn = qs(root, '[data-ref="pid-theme-btn"]');
  themeBtn.textContent = state.theme === "dark" ? "Terang (T)" : "Gelap (T)";
  themeBtn.setAttribute("aria-pressed", state.theme === "dark" ? "true" : "false");

  qs(root, '[data-ref="pid-btn-next"]').textContent = resolveNextLabel(
    state,
    totalSteps,
    totalQuestions,
  );
  const isFull = state.stage === "steps" && state.revealedSteps >= totalSteps;
  qs(root, '[data-ref="pid-btn-reveal"]').textContent = isFull ? "Ke Soal (A)" : "Buka Semua (A)";

  syncDockMeta(root, state, quickSol !== null, effectiveMode);
  syncStudioSwitch(root, state);
}

/**
 * Merender satu arah seluruh layar Mode Presentasi PID tanpa flicker saat reveal langkah.
 * @param {HTMLElement} root
 * @param {PidState} state
 * @param {readonly QuestionItem[]} questions
 * @param {Readonly<Record<string, QuickSolution>>} quickById
 * @param {PidState | null} prevState
 */
export function renderPidApp(root, state, questions, quickById, prevState) {
  const q = questions[state.index];
  if (!q) return;
  const quickSol = quickById[q.id] ?? null;
  const totalSteps = getTotalSteps(quickSol, state.viewMode);

  document.documentElement.dataset.theme = state.theme;
  root.style.setProperty("--pid-scale", String(state.fontScale / 100));
  root.dataset.stage = state.stage;

  const needContentRebuild =
    !prevState ||
    prevState.index !== state.index ||
    prevState.dataset !== state.dataset ||
    prevState.theme !== state.theme ||
    prevState.viewMode !== state.viewMode;

  if (needContentRebuild) {
    renderPidQuestionStage(root, q);
    rebuildPidStepsStage(root, q, quickSol, state);
    renderMathInContainer(qs(root, '[data-ref="pid-question-stage"]'), state.theme);
    renderMathInContainer(qs(root, '[data-ref="pid-steps-stage"]'), state.theme);
  }

  qs(root, '[data-ref="pid-question-stage"]').dataset.state =
    state.stage === "question" ? "open" : "closed";
  qs(root, '[data-ref="pid-steps-stage"]').dataset.state =
    state.stage === "steps" ? "open" : "closed";

  syncPidStepReveal(root, quickSol, state);
  renderStepDots(root, state, totalSteps);
  syncChromeControls(root, state, q, quickSol, questions.length);
}
