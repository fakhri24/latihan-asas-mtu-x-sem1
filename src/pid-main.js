import { PRACTICE_QUESTIONS } from "./core/bank/practice-bank.js";
import { createInitialPidState, jumpQuestion } from "./core/pid-state.js";
import { QUICK_SOLUTIONS_BY_ID } from "./core/quick-solutions/index.js";
import { createStore } from "./core/store.js";
import { qs } from "./ui/dom.js";
import { buildPidActions, handlePidKeydown } from "./ui/pid-actions.js";
import { initPidChrome } from "./ui/pid-chrome.js";
import { attachDialogBackdropFallback } from "./ui/pid-dialogs.js";
import { renderPidApp } from "./ui/pid-render.js";
import { isStudioFlagEnabled, loadTeacherAsasBank } from "./ui/teacher-loader.js";

const PID_THEME_KEY = "asas-mtu-x-sem1-pid-theme-v1";
const PID_SCALE_KEY = "asas-mtu-x-sem1-pid-scale-v1";

/**
 * Membaca nomor soal awal dari hash URL (#1..#40 atau #soal-15).
 * @param {string} hash
 * @returns {number}
 */
function parseInitialIndexFromHash(hash) {
  const match = /(\d+)/.exec(hash);
  if (!match) return 0;
  return Math.max(0, Number(match[1]) - 1);
}

async function bootstrapPid() {
  const root = document.getElementById("pid-app");
  if (!(root instanceof HTMLElement)) {
    throw new Error("Kontainer #pid-app tidak ditemukan.");
  }

  const studioAvailable = isStudioFlagEnabled();
  const asasQuestions = studioAvailable ? await loadTeacherAsasBank() : null;
  const savedTheme = localStorage.getItem(PID_THEME_KEY) === "dark" ? "dark" : "light";
  const savedScale = Number(localStorage.getItem(PID_SCALE_KEY)) || 100;
  const startIndex = parseInitialIndexFromHash(location.hash);

  const store = createStore(
    createInitialPidState({
      theme: savedTheme,
      studioAvailable: Boolean(asasQuestions),
      index: startIndex,
      fontScale: savedScale,
      totalQuestions: PRACTICE_QUESTIONS.length,
    }),
  );

  const getActiveQuestions = () =>
    store.getState().dataset === "asas" && asasQuestions ? asasQuestions : PRACTICE_QUESTIONS;

  const controller = new AbortController();
  const { signal } = controller;
  const chrome = initPidChrome(root, signal);
  const actions = buildPidActions(root, store, getActiveQuestions, chrome);

  let prevState = store.getState();
  store.subscribe(
    (nextState) => {
      localStorage.setItem(PID_THEME_KEY, nextState.theme);
      localStorage.setItem(PID_SCALE_KEY, String(nextState.fontScale));
      const targetHash = `#${nextState.index + 1}`;
      if (location.hash !== targetHash) history.replaceState(null, "", targetHash);
      renderPidApp(root, nextState, getActiveQuestions(), QUICK_SOLUTIONS_BY_ID, prevState);
      prevState = nextState;
    },
    { signal },
  );

  globalThis.addEventListener(
    "hashchange",
    () => {
      const idx = parseInitialIndexFromHash(location.hash);
      store.setState((s) => jumpQuestion(s, idx, getActiveQuestions().length));
    },
    { signal },
  );

  document.body.addEventListener(
    "click",
    (event) => {
      if (!(event.target instanceof Element)) return;
      const trigger = event.target.closest("[data-action]");
      if (!(trigger instanceof HTMLElement)) return;
      const name = trigger.dataset.action;
      if (name && Object.hasOwn(actions, name)) actions[name](trigger);
    },
    { signal },
  );

  document.addEventListener(
    "keydown",
    (event) => handlePidKeydown(event, root, store, actions, getActiveQuestions),
    { signal },
  );

  document.addEventListener(
    "fullscreenchange",
    () => {
      const fsBtn = qs(root, '[data-ref="pid-fullscreen-btn"]');
      const isFs = Boolean(document.fullscreenElement);
      fsBtn.textContent = isFs ? "Keluar (F)" : "Penuh (F)";
      fsBtn.setAttribute("aria-pressed", isFs ? "true" : "false");
    },
    { signal },
  );

  attachDialogBackdropFallback(root, signal);
  renderPidApp(root, prevState, getActiveQuestions(), QUICK_SOLUTIONS_BY_ID, null);
}

void bootstrapPid();
