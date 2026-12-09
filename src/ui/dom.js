import { renderFormattedBlocks } from "./format-text.js";

/**
 * @typedef {{
 *   left: string,
 *   right: string,
 *   display: boolean
 * }} KatexDelimiter
 * @typedef {(
 *   element: HTMLElement,
 *   options: {
 *     delimiters: KatexDelimiter[],
 *     throwOnError: boolean,
 *     macros?: Record<string, string>
 *   }
 * ) => void} RenderMathFn
 */

/** @type {Record<"light" | "dark", Record<string, string>>} */
const MATH_THEME_MACROS = Object.freeze({
  light: Object.freeze({
    "\\hlA": "\\textcolor{0369a1}{#1}",
    "\\hlB": "\\textcolor{b45309}{#1}",
    "\\hlC": "\\textcolor{047857}{#1}",
    "\\hlX": "\\textcolor{b91c1c}{#1}",
  }),
  dark: Object.freeze({
    "\\hlA": "\\textcolor{38bdf8}{#1}",
    "\\hlB": "\\textcolor{fbbf24}{#1}",
    "\\hlC": "\\textcolor{34d399}{#1}",
    "\\hlX": "\\textcolor{f87171}{#1}",
  }),
});

/**
 * Mengambil elemen HTMLElement dari root tertentu secara aman.
 * @param {ParentNode} root
 * @param {string} selector
 * @returns {HTMLElement}
 */
export function qs(root, selector) {
  const found = root.querySelector(selector);
  if (!(found instanceof HTMLElement)) {
    throw new Error(`Elemen wajib tidak ditemukan: ${selector}`);
  }
  return found;
}

/**
 * Mengambil elemen input atau select dari root tertentu.
 * @param {ParentNode} root
 * @param {string} selector
 * @returns {HTMLInputElement | HTMLSelectElement}
 */
export function qsControl(root, selector) {
  const found = root.querySelector(selector);
  if (found instanceof HTMLInputElement || found instanceof HTMLSelectElement) {
    return found;
  }
  throw new Error(`Kontrol formulir tidak ditemukan: ${selector}`);
}

/**
 * Mengambil elemen dialog native dari root tertentu.
 * @param {ParentNode} root
 * @param {string} selector
 * @returns {HTMLDialogElement}
 */
export function qsDialog(root, selector) {
  const found = root.querySelector(selector);
  if (!(found instanceof HTMLDialogElement)) {
    throw new Error(`Elemen dialog tidak ditemukan: ${selector}`);
  }
  return found;
}

/**
 * Mengambil elemen template HTML dari root tertentu.
 * @param {ParentNode} root
 * @param {string} selector
 * @returns {HTMLTemplateElement}
 */
export function qsTemplate(root, selector) {
  const found = root.querySelector(selector);
  if (!(found instanceof HTMLTemplateElement)) {
    throw new Error(`Elemen template tidak ditemukan: ${selector}`);
  }
  return found;
}

/**
 * Menduplikasi node akar dari template HTML5 tanpa memakai innerHTML.
 * @param {HTMLTemplateElement} templateEl
 * @returns {HTMLElement}
 */
export function cloneTemplateElement(templateEl) {
  const fragment = templateEl.content.cloneNode(true);
  if (
    !(fragment instanceof DocumentFragment) ||
    !(fragment.firstElementChild instanceof HTMLElement)
  ) {
    throw new Error("Isi template harus memiliki satu elemen akar yang valid.");
  }
  return fragment.firstElementChild;
}

/**
 * Mengisi kontainer paragraf aman dari teks multi-baris tanpa innerHTML.
 * @param {HTMLElement} container
 * @param {string} rawText
 */
export function setFormattedLines(container, rawText) {
  renderFormattedBlocks(container, rawText);
}

/**
 * Merender ekspresi KaTeX hanya dengan delimiter standar $...$ dan $$...$$ serta warna adaptif tema.
 * @param {HTMLElement} container
 * @param {"light" | "dark"} [theme]
 */
export function renderMathInContainer(container, theme) {
  const host = /** @type {typeof globalThis & { renderMathInElement?: RenderMathFn }} */ (
    globalThis
  );
  if (typeof host.renderMathInElement !== "function") return;

  const activeTheme =
    theme ?? (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

  host.renderMathInElement(container, {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "$", right: "$", display: false },
    ],
    throwOnError: false,
    macros: { ...MATH_THEME_MACROS[activeTheme] },
  });
}

/**
 * Memformat detik tersisa menjadi tampilan jam:menit:detik (JJ:MM:DD).
 * @param {number} totalSeconds
 * @returns {string}
 */
export function formatClock(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  return [hrs, mins, secs].map((n) => String(n).padStart(2, "0")).join(":");
}
