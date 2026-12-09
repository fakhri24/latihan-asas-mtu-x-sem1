/** @typedef {import("../types.js").QuickSolution} QuickSolution */

/** @type {QuickSolution[]} */
export const BAB4_QUICK_B = [
  {
    questionId: "lat-16",
    trickTag: "Trik Coret Pecahan Dulu",
    summary:
      "Jangan dikali jadi $216$! Gabung ke satu pecahan lalu coret kecil dulu baru hitung log-nya.",
    steps: [
      {
        label: "Gabung numerus (tambah = kali, kurang = bagi) lalu coret:",
        math: "$$\\frac{18 \\cdot 12}{8} = \\frac{\\hlA{\\mathbf{9}} \\cdot \\hlB{\\mathbf{3}}}{1} = \\hlC{\\mathbf{27}}$$",
      },
      {
        label: "Tentukan pangkat basis $3$:",
        math: "$${}^3\\log 27 = {}^3\\log 3^{\\hlC{\\mathbf{3}}} = \\hlC{\\mathbf{3}}$$",
      },
    ],
    finalAnswer: "C · $3$",
  },
  {
    questionId: "lat-17",
    trickTag: "Trik Coret A² − B²",
    summary:
      "Misalkan $A = {}^3\\log m$ dan $B = {}^3\\log n$: bentuk $\\frac{A^2 - B^2}{A - B}$ langsung tersisa $A + B$.",
    steps: [
      {
        label: "Coret $(A - B)$ dengan pola selisih kuadrat:",
        math: "$$\\frac{\\hlX{(A - B)}(A + B)}{\\hlX{A - B}} = \\hlA{A} + \\hlB{B}$$",
      },
      {
        label: "Kembalikan ke logaritma basis $3$:",
        math: "$${}^3\\log m + {}^3\\log n = \\hlC{{}^3\\log(mn)}$$",
      },
    ],
    finalAnswer: "B · ${}^3\\log(mn)$",
  },
  {
    questionId: "lat-18",
    trickTag: "Trik Coret Rantai p",
    summary:
      "Tukar posisi perkalian lalu coret basis dan numerus $p$, tinggal persamaan logaritma tunggal.",
    steps: [
      {
        label: "Coret rantai $\\hlX{p}$:",
        math: "$${}^3\\log \\hlX{p} \\cdot {}^{\\hlX{p}}\\log(2x + 3) = 2 \\quad \\longrightarrow \\quad \\hlA{{}^3\\log(2x + 3) = 2}$$",
      },
      {
        label: "Ubah ke pangkat $3^2 = 9$:",
        math: "$$2x + 3 = 3^{\\hlB{\\mathbf{2}}} = 9 \\quad \\longrightarrow \\quad 2x = 6 \\quad \\longrightarrow \\quad x = \\hlC{\\mathbf{3}}$$",
      },
    ],
    finalAnswer: "B · $3$",
  },
  {
    questionId: "lat-19",
    trickTag: "Trik Coret Rantai & Bagi 3",
    summary:
      "Ubah $125 = 5^3$, tarik pangkat $3$ untuk membagi $6$, coret $5$, lalu langsung $x = 3^2$.",
    steps: [
      {
        label: "Ubah $125 = 5^{\\hlB{\\mathbf{3}}}$ lalu coret rantai $\\hlX{5}$:",
        math: "$$\\hlB{\\mathbf{3}} \\cdot ({}^3\\log \\hlX{5} \\cdot {}^{\\hlX{5}}\\log x) = 6 \\quad \\longrightarrow \\quad \\mathbf{3} \\cdot {}^3\\log x = 6$$",
      },
      {
        label: "Bagi $3$ lalu ubah ke bentuk pangkat:",
        math: "$${}^3\\log x = \\hlA{\\mathbf{2}} \\quad \\longrightarrow \\quad x = 3^{\\hlA{\\mathbf{2}}} = \\hlC{\\mathbf{9}}$$",
      },
    ],
    finalAnswer: "C · $9$",
  },
  {
    questionId: "lat-20",
    trickTag: "Trik Basis 2 & Rantai",
    summary:
      "Ubah ke basis $2$ lewat ${}^a\\log b = \\frac{{}^2\\log b}{{}^2\\log a}$, lalu pecah $20 = 2^2 \\cdot 5$ dan $6 = 2 \\cdot 3$.",
    steps: [
      {
        label: "Cari ${}^2\\log 5$ dulu lewat rantai ${}^2\\log 3 \\cdot {}^3\\log 5$:",
        math: "$$\\hlA{{}^2\\log 3 = a},\\qquad \\hlB{{}^2\\log 5} = {}^2\\log \\hlX{3} \\cdot {}^{\\hlX{3}}\\log 5 = \\hlB{ab}$$",
      },
      {
        label: "Pecah $20 = 2^2 \\cdot 5$ dan $6 = 2 \\cdot 3$ dalam basis $2$ (kali jadi tambah):",
        math: "$$\\frac{{}^2\\log 20}{{}^2\\log 6} = \\frac{\\hlA{\\mathbf{2}}\\,{}^2\\log 2 + {}^2\\log \\hlB{5}}{{}^2\\log 2 + {}^2\\log \\hlA{3}} = \\hlC{\\frac{2 + ab}{1 + a}}$$",
      },
    ],
    finalAnswer: "B · $\\dfrac{2 + ab}{1 + a}$",
  },
];
