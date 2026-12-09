/** @typedef {import("../types.js").QuickSolution} QuickSolution */

/** @type {QuickSolution[]} */
export const BAB7_QUICK_A = [
  {
    questionId: "lat-21",
    trickTag: "Trik Anti-Jomblo & Anti-Mendua",
    summary:
      "Cukup pindai angka depan setiap pasangan: domain $\\{1, 2, 3\\}$ wajib muncul tepat satu kali.",
    steps: [
      {
        label: "Coret opsi yang mendua atau ada anggota domain yang hilang:",
        math: "$$\\begin{aligned} \\text{A: } \\hlX{1}\\text{ mendua},\\quad &\\text{B: } \\hlX{2}\\text{ jomblo} \\\\ \\text{D: } \\hlX{2}\\text{ mendua},\\quad &\\text{E: } \\hlX{1}\\text{ jomblo} \\end{aligned}$$",
      },
      {
        label: "Hanya opsi C memuat tepat satu pasangan untuk $1, 2, 3$:",
        math: "$$\\hlC{\\{(1, q),\\; (2, q),\\; (3, r)\\}}$$",
      },
    ],
    finalAnswer: "C · $\\{(1, q), (2, q), (3, r)\\}$",
  },
  {
    questionId: "lat-22",
    trickTag: "Trik Uji Garis Vertikal",
    summary:
      "Fungsi berarti setiap satu nilai $x$ hanya punya tepat satu nilai $y$ (garis vertikal memotong grafik maksimal $1$ titik).",
    steps: [
      {
        label: "Cek opsi A, B, C, E (masing-masing berbentuk $y = f(x)$):",
        math: "$$\\text{Tiap } x \\text{ menghasilkan tepat } \\hlA{\\mathbf{1}\\text{ nilai } y} \\quad \\text{(lolos Uji Garis Vertikal)}$$",
      },
      {
        label: "Garis tegak $x = 3$ punya tak hingga nilai $y$ pada satu $x = 3$:",
        math: "$$\\hlX{x = 3} \\;\\to\\; \\text{dipotong banyak titik} \\;\\to\\; \\hlC{\\text{Bukan fungsi}}$$",
      },
    ],
    finalAnswer: "D · Garis tegak $x = 3$",
  },
  {
    questionId: "lat-23",
    trickTag: "Trik Kurung Selang",
    summary:
      "Batas tidak ikut ($>$) memakai kurung biasa $($, batas ikut ($\\le$) memakai kurung siku $]$.",
    steps: [
      {
        label: "Terjemahkan batas kiri dan kanan daya baterai:",
        math: "$$\\text{Tidak boleh } 0\\% \\; (\\hlA{x > 0}) \\quad \\text{dan maksimal } 100\\% \\; (\\hlB{x \\le 100})$$",
      },
      {
        label: "Pasang kurung biasa di kiri dan siku di kanan:",
        math: "$$\\hlA{(}0,\\; 100\\hlB{]} = \\hlC{(0, 100]}$$",
      },
    ],
    finalAnswer: "C · $(0, 100]$",
  },
  {
    questionId: "lat-24",
    trickTag: "Trik Kata Kunci Linear",
    summary:
      'Kata "setiap jam" langsung menempel pada $x$, sedangkan "biaya awal" menjadi konstanta tetap.',
    steps: [
      {
        label: "Pasangkan tarif berubah dan biaya tetap:",
        math: "$$\\begin{aligned} \\hlA{15.000}\\text{ / jam} &\\to \\hlA{15.000x} \\\\ \\hlB{25.000}\\text{ awal} &\\to +\\hlB{25.000} \\end{aligned}$$",
      },
      {
        label: "Susun rumus $f(x)$ (hanya opsi B yang cocok):",
        math: "$$\\hlC{f(x) = 15.000x + 25.000}$$",
      },
    ],
    finalAnswer: "B · $15.000x + 25.000$; biaya tetap awal saat $x = 0$",
  },
  {
    questionId: "lat-25",
    summary: "Cek cabang interval masing-masing angka, hitung terpisah, lalu jumlahkan langsung.",
    steps: [
      {
        label: "Evaluasi $x = 1$ (cabang atas) dan $x = 4$ (cabang bawah):",
        math: "$$f(\\hlA{\\mathbf{1}}) = \\hlA{\\mathbf{5}},\\qquad f(\\hlB{\\mathbf{4}}) = 3(\\hlB{\\mathbf{4}}) - 1 = \\hlB{\\mathbf{11}}$$",
      },
      {
        label: "Jumlahkan kedua hasil:",
        math: "$$f(1) + f(4) = \\hlA{\\mathbf{5}} + \\hlB{\\mathbf{11}} = \\hlC{\\mathbf{16}}$$",
      },
    ],
    finalAnswer: "$16$",
  },
];
