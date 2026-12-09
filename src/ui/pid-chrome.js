import { qs } from "./dom.js";

const TOP_TRIGGER_PX = 68;
const BOTTOM_TRIGGER_PX = 76;
const HOVER_HIDE_MS = 1800;
const LEAVE_HIDE_MS = 1200;

/**
 * @typedef {{
 *   show: () => void,
 *   hide: () => void,
 *   toggle: () => void,
 *   togglePin: () => void,
 *   isPinned: () => boolean,
 *   isVisible: () => boolean
 * }} PidChromeController
 */

/** @param {EventTarget | null} target */
function isInteractiveStageTarget(target) {
  if (!(target instanceof Element)) return true;
  return Boolean(target.closest("button, a, input, select, textarea, dialog, [data-action]"));
}

/** @param {EventTarget | null} target @param {HTMLElement} topbar @param {HTMLElement} dock */
function isInsideChrome(target, topbar, dock) {
  return target instanceof Node && (topbar.contains(target) || dock.contains(target));
}

/**
 * Menyelaraskan atribut DOM & inert untuk bilah chrome melayang.
 * @param {HTMLElement} root
 * @param {{ topbar: HTMLElement, dock: HTMLElement, cornerHud: HTMLElement, cornerBtn: HTMLElement, pinBtn: HTMLElement }} els
 * @param {boolean} shown
 * @param {boolean} pinned
 */
function applyChromeDomState(root, els, shown, pinned) {
  root.dataset.chrome = shown ? "visible" : "hidden";
  root.dataset.chromePinned = String(pinned);
  els.topbar.inert = !shown;
  els.dock.inert = !shown;
  els.cornerHud.inert = shown;
  els.cornerBtn.setAttribute("aria-expanded", String(shown));
  els.pinBtn.textContent = pinned ? "Auto-Hide" : "Sematkan";
  els.pinBtn.setAttribute("aria-pressed", String(pinned));
  els.pinBtn.dataset.state = pinned ? "active" : "idle";
}

/**
 * Mengelola mode Auto-Hide floating topbar & dock ramah mouse hover dan layar sentuh PID.
 * @param {HTMLElement} root
 * @param {AbortSignal} signal
 * @returns {PidChromeController}
 */
export function initPidChrome(root, signal) {
  const topbar = qs(root, '[data-ref="pid-topbar"]');
  const dock = qs(root, '[data-ref="pid-dock"]');
  const cornerHud = qs(root, '[data-ref="pid-corner-hud"]');
  const cornerBtn = qs(root, '[data-ref="pid-corner-menu"]');
  const pinBtn = qs(root, '[data-ref="pid-pin-btn"]');
  const stageMain = qs(root, '[data-ref="pid-stage-main"]');

  let visible = false;
  let pinned = false;
  /** @type {number | null} */
  let hideTimer = null;

  const clearHideTimer = () => {
    if (hideTimer !== null) {
      globalThis.clearTimeout(hideTimer);
      hideTimer = null;
    }
  };

  const els = { topbar, dock, cornerHud, cornerBtn, pinBtn };
  const syncDom = () => applyChromeDomState(root, els, visible || pinned, pinned);

  const show = () => {
    clearHideTimer();
    if (!visible) {
      visible = true;
      syncDom();
    }
  };

  const hide = () => {
    clearHideTimer();
    if (pinned || !visible) return;
    visible = false;
    syncDom();
  };

  /** @param {number} delayMs */
  const scheduleHide = (delayMs) => {
    if (pinned || !visible || hideTimer !== null) return;
    if (root.querySelector("dialog[open]")) return;
    hideTimer = globalThis.setTimeout(() => {
      hideTimer = null;
      if (!pinned && !root.querySelector("dialog[open]")) hide();
    }, delayMs);
  };

  const toggle = () => {
    clearHideTimer();
    if (pinned) {
      pinned = false;
      visible = false;
    } else {
      visible = !visible;
    }
    syncDom();
  };

  const togglePin = () => {
    clearHideTimer();
    pinned = !pinned;
    visible = pinned;
    syncDom();
  };

  document.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse") return;
      const nearEdge =
        event.clientY <= TOP_TRIGGER_PX || event.clientY >= window.innerHeight - BOTTOM_TRIGGER_PX;
      if (nearEdge) {
        show();
        return;
      }
      if (visible && !pinned && !isInsideChrome(event.target, topbar, dock)) {
        scheduleHide(HOVER_HIDE_MS);
      }
    },
    { signal },
  );

  for (const bar of [topbar, dock]) {
    bar.addEventListener("pointerenter", () => clearHideTimer(), { signal });
    bar.addEventListener(
      "pointerleave",
      (event) => {
        if (event.pointerType === "mouse") scheduleHide(LEAVE_HIDE_MS);
      },
      { signal },
    );
  }

  stageMain.addEventListener(
    "click",
    (event) => {
      if (isInteractiveStageTarget(event.target)) return;
      if (globalThis.getSelection?.()?.toString().trim()) return;
      toggle();
    },
    { signal },
  );

  signal.addEventListener("abort", () => clearHideTimer(), { once: true });
  syncDom();

  return {
    show,
    hide,
    toggle,
    togglePin,
    isPinned: () => pinned,
    isVisible: () => visible || pinned,
  };
}
