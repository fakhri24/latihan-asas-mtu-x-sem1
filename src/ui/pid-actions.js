import {
  PID_FONT_STEP,
  adjustFontScale,
  jumpQuestion,
  resetFontScale,
  setPidDataset,
  stepNext,
  stepPrev,
  toggleRevealAll,
  toggleViewMode,
} from "../core/pid-state.js";
import { QUICK_SOLUTIONS_BY_ID } from "../core/quick-solutions/index.js";
import { qsDialog } from "./dom.js";
import { openPidPeekDialog, populatePidGridDialog } from "./pid-dialogs.js";

/** @typedef {import("../core/types.js").QuestionItem} QuestionItem */
/** @typedef {import("../core/types.js").PidState} PidState */
/** @typedef {import("./pid-chrome.js").PidChromeController} PidChromeController */
/** @typedef {{ getState: () => PidState, setState: (u: (s: PidState) => PidState) => void }} PidStore */

/**
 * Mengaktifkan atau keluar dari mode layar penuh secara aman.
 */
function toggleFullscreenSafe() {
  if (document.fullscreenElement) {
    void document.exitFullscreen?.();
  } else {
    void document.documentElement.requestFullscreen?.();
  }
}

/**
 * Membangun peta aksi klik untuk bilah kontrol, top bar, dan modal PID.
 * @param {HTMLElement} root
 * @param {PidStore} store
 * @param {() => readonly QuestionItem[]} getActiveQuestions
 * @param {PidChromeController} chrome
 * @returns {Record<string, (el: HTMLElement) => void>}
 */
export function buildPidActions(root, store, getActiveQuestions, chrome) {
  return {
    "pid-next": () =>
      store.setState((s) => stepNext(s, getActiveQuestions(), QUICK_SOLUTIONS_BY_ID)),
    "pid-prev": () => store.setState((s) => stepPrev(s)),
    "pid-reveal-all": () =>
      store.setState((s) => toggleRevealAll(s, getActiveQuestions(), QUICK_SOLUTIONS_BY_ID)),
    "pid-toggle-view": () =>
      store.setState((s) => toggleViewMode(s, getActiveQuestions(), QUICK_SOLUTIONS_BY_ID)),
    "pid-reset": () => store.setState((s) => ({ ...s, stage: "question", revealedSteps: 0 })),
    "pid-font-down": () => store.setState((s) => adjustFontScale(s, -PID_FONT_STEP)),
    "pid-font-up": () => store.setState((s) => adjustFontScale(s, PID_FONT_STEP)),
    "pid-font-reset": () => store.setState((s) => resetFontScale(s)),
    "pid-toggle-chrome": () => chrome.toggle(),
    "pid-toggle-pin": () => chrome.togglePin(),
    "pid-toggle-theme": () =>
      store.setState((s) => ({ ...s, theme: s.theme === "light" ? "dark" : "light" })),
    "pid-fullscreen": () => toggleFullscreenSafe(),
    "open-grid": () => {
      const state = store.getState();
      populatePidGridDialog(root, getActiveQuestions(), QUICK_SOLUTIONS_BY_ID, state.index);
      const dlg = qsDialog(root, '[data-ref="pid-grid-dialog"]');
      if (!dlg.open) dlg.showModal();
    },
    "open-peek": () => {
      const state = store.getState();
      const q = getActiveQuestions()[state.index];
      if (q) openPidPeekDialog(root, q, state.theme);
    },
    "open-help": () => {
      const dlg = qsDialog(root, '[data-ref="pid-help-dialog"]');
      if (!dlg.open) dlg.showModal();
    },
    "pid-jump": (el) => {
      const idx = Number(el.dataset.index ?? 0);
      store.setState((s) => jumpQuestion(s, idx, getActiveQuestions().length));
      const dlg = qsDialog(root, '[data-ref="pid-grid-dialog"]');
      if (dlg.open) dlg.close();
    },
    "pid-set-dataset": (el) => {
      const ds = el.dataset.dataset;
      if (ds !== "latihan" && ds !== "asas") return;
      store.setState((s) => setPidDataset(s, ds));
    },
  };
}

/**
 * Memetakan tombol keyboard & remote clicker presentasi ke aksi PID yang sesuai.
 * @param {KeyboardEvent} event
 * @param {HTMLElement} root
 * @param {PidStore} store
 * @param {Record<string, (el: HTMLElement) => void>} actions
 * @param {() => readonly QuestionItem[]} getActiveQuestions
 */
export function handlePidKeydown(event, root, store, actions, getActiveQuestions) {
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  const openDialog = root.querySelector("dialog[open]");
  if (openDialog instanceof HTMLDialogElement) {
    const keyLow = event.key.toLowerCase();
    if (keyLow === "s" || keyLow === "g") {
      event.preventDefault();
      openDialog.close();
    }
    return;
  }

  /** @type {Record<string, () => void>} */
  const keyMap = {
    " ": () => actions["pid-next"](root),
    ArrowRight: () => actions["pid-next"](root),
    PageDown: () => actions["pid-next"](root),
    ArrowLeft: () => actions["pid-prev"](root),
    Backspace: () => actions["pid-prev"](root),
    PageUp: () => actions["pid-prev"](root),
    ArrowDown: () =>
      store.setState((s) => jumpQuestion(s, s.index + 1, getActiveQuestions().length)),
    ArrowUp: () => store.setState((s) => jumpQuestion(s, s.index - 1, getActiveQuestions().length)),
    a: () => actions["pid-reveal-all"](root),
    v: () => actions["pid-toggle-view"](root),
    s: () => actions["open-peek"](root),
    g: () => actions["open-grid"](root),
    r: () => actions["pid-reset"](root),
    t: () => actions["pid-toggle-theme"](root),
    f: () => actions["pid-fullscreen"](root),
    m: () => actions["pid-toggle-chrome"](root),
    "?": () => actions["open-help"](root),
    "+": () => actions["pid-font-up"](root),
    "=": () => actions["pid-font-up"](root),
    "-": () => actions["pid-font-down"](root),
    0: () => actions["pid-font-reset"](root),
  };

  const handler = keyMap[event.key] ?? keyMap[event.key.toLowerCase()];
  if (!handler) return;
  event.preventDefault();
  handler();
}
