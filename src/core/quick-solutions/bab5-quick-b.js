/** @typedef {import("../types.js").QuickSolution} QuickSolution */

/** @type {QuickSolution[]} */
export const BAB5_QUICK_B = [
  {
    questionId: "lat-36",
    trickTag: "Trik Balik Tanda Jumlah",
    summary:
      "Hitung jumlah ($S$) dan kali ($P$) kedua akar, lalu masukkan ke $x^2 - Sx + P = 0$ (tanda $S$ dibalik).",
    steps: [
      {
        label: "Hitung jumlah $S$ dan hasil kali $P$:",
        math: "$$S = -3 + 7 = \\hlA{\\mathbf{+4}},\\qquad P = (-3)(7) = \\hlB{\\mathbf{-21}}$$",
      },
      {
        label: "Balik tanda $S$ menjadi $-4x$, pertahankan tanda $P$:",
        math: "$$x^2 - \\hlA{\\mathbf{4}}x \\hlB{- 21} = 0 \\quad \\longrightarrow \\quad \\hlC{x^2 - 4x - 21 = 0}$$",
      },
    ],
    finalAnswer: "B · $x^2 - 4x - 21 = 0$",
  },
  {
    questionId: "lat-37",
    trickTag: "Trik Substitusi Balik x → x − 2",
    summary:
      "Akar baru naik $+2$: cukup ganti setiap $x$ pada persamaan awal dengan kebalikannya $(x - 2)$!",
    steps: [
      {
        label: "Ganti $x$ dengan $\\hlA{(x - 2)}$ di $x^2 - 6x + 2 = 0$:",
        math: "$$\\hlA{(x - 2)}^2 - 6\\hlA{(x - 2)} + 2 = 0$$",
      },
      {
        label: "Jabarkan langsung dan rapikan koefisiennya:",
        math: "$$\\begin{aligned} (x^2 - 4x + 4) - 6x + 12 + 2 &= 0 \\\\ \\hlC{x^2 - 10x + 18} &= \\hlC{0} \\end{aligned}$$",
      },
    ],
    finalAnswer: "C · $x^2 - 10x + 18 = 0$",
    finalNote:
      "Asal trik: akar baru $y = x + 2 \\to x = y - 2$ disubstitusi balik ke persamaan awal.",
  },
  {
    questionId: "lat-38",
    trickTag: "Trik Tripel Pythagoras Hafalan",
    summary:
      "Tangga miring $13$ m langsung memicu tripel $(5, 12, 13)$ — cek selisihnya, selesai dalam 2 detik!",
    steps: [
      {
        label: "Ingat tripel Pythagoras dengan sisi miring $\\hlA{\\mathbf{13}}$:",
        math: "$$(\\hlB{\\mathbf{5}},\\; \\hlC{\\mathbf{12}},\\; \\hlA{\\mathbf{13}}) \\quad \\text{cek selisih: } \\hlC{\\mathbf{12}} - \\hlB{\\mathbf{5}} = \\mathbf{7}\\text{ m (cocok!)}$$",
      },
      {
        label: "Tinggi tembok $t$ adalah sisi yang lebih panjang:",
        math: "$$t = \\hlC{\\mathbf{12}\\text{ m}}$$",
      },
    ],
    finalAnswer: "D · $12$ m",
  },
  {
    questionId: "lat-39",
    trickTag: "Substitusi Langsung x = −2",
    summary:
      "Akar artinya memenuhi persamaan: masukkan langsung $x = -2$, hitung cepat $b$ dalam dua baris.",
    steps: [
      {
        label: "Masukkan $x = \\hlA{-2}$ ke $2x^2 + bx - 14 = 0$:",
        math: "$$2(\\hlA{-2})^2 + b(\\hlA{-2}) - 14 = 0 \\quad \\longrightarrow \\quad 8 - 2b - 14 = 0$$",
      },
      {
        label: "Pindahkan $2b$ dan bagi $2$:",
        math: "$$2b = -6 \\quad \\longrightarrow \\quad b = \\hlC{\\mathbf{-3}}$$",
      },
    ],
    finalAnswer: "B · $-3$",
  },
  {
    questionId: "lat-40",
    trickTag: "Trik S² − 2P",
    summary:
      "Langsung baca jumlah $S = 5$ dan kali $P = -4$, lalu masukkan ke rumus kilat $S^2 - 2P$.",
    steps: [
      {
        label: "Baca $S = \\alpha + \\beta$ dan $P = \\alpha\\beta$ dari $x^2 - 5x - 4 = 0$:",
        math: "$$S = \\hlA{\\mathbf{5}},\\qquad P = \\hlB{\\mathbf{-4}}$$",
      },
      {
        label: "Hitung $S^2 - 2P$:",
        math: "$$\\alpha^2 + \\beta^2 = \\hlA{\\mathbf{5}}^2 - 2(\\hlB{\\mathbf{-4}}) = 25 + 8 = \\hlC{\\mathbf{33}}$$",
      },
    ],
    finalAnswer: "E · $33$",
    finalNote:
      "Asal rumus: $(\\alpha + \\beta)^2 = \\alpha^2 + 2\\alpha\\beta + \\beta^2$, sehingga $\\alpha^2 + \\beta^2 = S^2 - 2P$.",
  },
];
