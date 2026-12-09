/** @typedef {import("./types.js").QuestionItem} QuestionItem */
/** @typedef {import("./types.js").QuickSolution} QuickSolution */
/** @typedef {import("./types.js").PidState} PidState */
/** @typedef {import("./types.js").PidViewMode} PidViewMode */

export const PID_FONT_MIN = 80;
export const PID_FONT_MAX = 140;
export const PID_FONT_STEP = 10;

/** @param {number} value @param {number} min @param {number} max */
function clampNumber(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

/** @param {number} value */
export function normalizeFontScale(value) {
  const safe = Number.isFinite(value) ? value : 100;
  const snapped = Math.round(safe / PID_FONT_STEP) * PID_FONT_STEP;
  return clampNumber(snapped, PID_FONT_MIN, PID_FONT_MAX);
}

/**
 * Membangun state awal Mode Presentasi PID/Smart TV dengan batas aman.
 * @param {{ theme?: "light" | "dark", studioAvailable?: boolean, index?: number, fontScale?: number, totalQuestions?: number }} [opts]
 * @returns {PidState}
 */
export function createInitialPidState(opts = {}) {
  const maxIndex = Math.max(0, (opts.totalQuestions ?? 40) - 1);
  return {
    theme: opts.theme === "dark" ? "dark" : "light",
    studioAvailable: Boolean(opts.studioAvailable),
    dataset: "latihan",
    index: clampNumber(Math.trunc(opts.index ?? 0), 0, maxIndex),
    stage: "question",
    revealedSteps: 0,
    viewMode: "quick",
    fontScale: normalizeFontScale(opts.fontScale ?? 100),
  };
}

/** @param {QuickSolution | null} quickSolution @param {PidViewMode} requestedMode @returns {PidViewMode} */
export function resolveEffectiveViewMode(quickSolution, requestedMode) {
  if (requestedMode === "quick" && quickSolution !== null) return "quick";
  return "standard";
}

/** @param {QuickSolution | null} quickSolution @param {PidViewMode} viewMode @returns {number} */
export function getTotalSteps(quickSolution, viewMode) {
  const effective = resolveEffectiveViewMode(quickSolution, viewMode);
  if (effective === "quick" && quickSolution !== null) return quickSolution.steps.length + 1;
  return 1;
}

/** @param {PidState} state @param {readonly QuestionItem[]} questions @param {Readonly<Record<string, QuickSolution>>} quickById @returns {PidState} */
export function stepNext(state, questions, quickById) {
  const q = questions[state.index];
  if (!q) return state;
  const total = getTotalSteps(quickById[q.id] ?? null, state.viewMode);

  if (state.stage === "question") {
    return { ...state, stage: "steps", revealedSteps: 1 };
  }
  if (state.revealedSteps < total) {
    return { ...state, revealedSteps: state.revealedSteps + 1 };
  }
  if (state.index < questions.length - 1) {
    return { ...state, index: state.index + 1, stage: "question", revealedSteps: 0 };
  }
  return state;
}

/** @param {PidState} state @returns {PidState} */
export function stepPrev(state) {
  if (state.stage === "steps" && state.revealedSteps > 1) {
    return { ...state, revealedSteps: state.revealedSteps - 1 };
  }
  if (state.stage === "steps") {
    return { ...state, stage: "question", revealedSteps: 0 };
  }
  if (state.index > 0) {
    return { ...state, index: state.index - 1, stage: "question", revealedSteps: 0 };
  }
  return state;
}

/** @param {PidState} state @param {number} targetIndex @param {number} totalCount @returns {PidState} */
export function jumpQuestion(state, targetIndex, totalCount) {
  const maxIndex = Math.max(0, totalCount - 1);
  return {
    ...state,
    index: clampNumber(Math.trunc(targetIndex), 0, maxIndex),
    stage: "question",
    revealedSteps: 0,
  };
}

/** @param {PidState} state @param {readonly QuestionItem[]} questions @param {Readonly<Record<string, QuickSolution>>} quickById @returns {PidState} */
export function toggleRevealAll(state, questions, quickById) {
  const q = questions[state.index];
  if (!q) return state;
  const total = getTotalSteps(quickById[q.id] ?? null, state.viewMode);
  if (state.stage === "steps" && state.revealedSteps >= total) {
    return { ...state, stage: "question", revealedSteps: 0 };
  }
  return { ...state, stage: "steps", revealedSteps: total };
}

/** @param {PidState} state @param {readonly QuestionItem[]} questions @param {Readonly<Record<string, QuickSolution>>} quickById @returns {PidState} */
export function toggleViewMode(state, questions, quickById) {
  const q = questions[state.index];
  if (!q) return state;
  const quickSol = quickById[q.id] ?? null;
  if (quickSol === null) return { ...state, viewMode: "standard" };

  const nextMode = state.viewMode === "quick" ? "standard" : "quick";
  if (state.stage === "question") return { ...state, viewMode: nextMode };
  const nextTotal = getTotalSteps(quickSol, nextMode);
  return {
    ...state,
    viewMode: nextMode,
    revealedSteps: clampNumber(state.revealedSteps, 1, nextTotal),
  };
}

/** @param {PidState} state @param {number} delta @returns {PidState} */
export function adjustFontScale(state, delta) {
  return { ...state, fontScale: normalizeFontScale(state.fontScale + delta) };
}

/** @param {PidState} state @returns {PidState} */
export function resetFontScale(state) {
  return { ...state, fontScale: 100 };
}

/** @param {PidState} state @param {"latihan" | "asas"} dataset @returns {PidState} */
export function setPidDataset(state, dataset) {
  return {
    ...state,
    dataset,
    index: 0,
    stage: "question",
    revealedSteps: 0,
    viewMode: dataset === "asas" ? "standard" : "quick",
  };
}
