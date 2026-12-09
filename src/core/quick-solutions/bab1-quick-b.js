/** @typedef {import("../types.js").QuickSolution} QuickSolution */

/** @type {QuickSolution[]} */
export const BAB1_QUICK_B = [
  {
    questionId: "lat-06",
    trickTag: "Trik Bagi 2 di Dalam Kurung",
    summary:
      "Bagi setiap isi akar di dalam kurung dengan $2$, tarik akarnya, lalu kalikan $\\sqrt{3}$.",
    steps: [
      {
        label:
          "Bagi $2$ isi akar ($8, 18, 32 \\to 4, 9, 16$) lalu tarik akarnya sebagai kelipatan $\\hlA{\\sqrt{2}}$:",
        math: "$$(\\hlB{\\mathbf{2}} + \\hlB{\\mathbf{3}} - \\hlB{\\mathbf{4}})\\hlA{\\sqrt{2}} = \\mathbf{1}\\sqrt{2} = \\hlA{\\sqrt{2}}$$",
      },
      {
        label: "Kalikan langsung dengan $\\sqrt{3}$:",
        math: "$$\\sqrt{3} \\cdot \\hlA{\\sqrt{2}} = \\hlC{\\sqrt{6}}$$",
      },
    ],
    finalAnswer: "B · $\\sqrt{6}$",
  },
  {
    questionId: "lat-07",
    trickTag: "Trik Pangkat Negatif = Balik",
    layout: "two-col",
    summary:
      "Rapikan pangkat di dalam kurung dulu, lalu pangkat $-\\frac{1}{2}$ membalik dan mengakar.",
    steps: [
      {
        label: "Kurangkan pangkat atas dengan pangkat bawah:",
        math: "$$a^{\\frac{1}{2} - (-\\frac{1}{2})} \\cdot b^{-1 - 1} = \\hlA{a^{\\mathbf{1}}} \\cdot \\hlB{b^{\\mathbf{-2}}}$$",
      },
      {
        label: "Kalikan eksponen dengan $-\\frac{1}{2}$:",
        math: "$$(\\hlA{a} \\hlB{b^{-2}})^{-\\frac{1}{2}} = a^{-\\frac{1}{2}} b^{\\mathbf{1}} = \\frac{\\hlB{b}}{\\hlA{\\sqrt{a}}}$$",
      },
      {
        label: "Substitusi $a = 9$ dan $b = 12$:",
        math: "$$\\frac{\\hlB{\\mathbf{12}}}{\\hlA{\\sqrt{9}}} = \\frac{12}{3} = \\hlC{\\mathbf{4}}$$",
      },
    ],
    finalAnswer: "$4$",
  },
  {
    questionId: "lat-08",
    trickTag: "Cek 3 Jebakan Eksponen",
    layout: "two-col",
    summary:
      "Uji cepat 3 aturan dasar: $a^0 = 1$, naikkan basis $4 = 2^2$, dan koefisien ikut dipangkatkan.",
    steps: [
      {
        label: "Pernyataan (1) — Benar:",
        math: "$$\\hlA{5^0} + \\hlB{2^{-1}} = 1 + \\frac{1}{2} = \\hlC{\\frac{3}{2}}$$",
      },
      {
        label: "Pernyataan (2) — Benar (ubah $4^{1-x} = 2^{2-2x}$):",
        math: "$$\\begin{aligned} \\frac{2^{-1}}{(2^2)^{1-x}} &= 2^{-1 - (2 - 2x)} \\\\ &= 2^{-1 - 2 + 2x} = \\hlC{2^{2x - 3}} \\end{aligned}$$",
      },
      {
        label: "Pernyataan (3) — Salah (jebakan koefisien):",
        math: "$$(\\hlX{\\mathbf{3}}a^2)^{\\mathbf{3}} = \\hlX{\\mathbf{27}}a^6 \\neq 9a^6$$",
      },
    ],
    finalAnswer: "(1) Benar · (2) Benar · (3) Salah",
  },
  {
    questionId: "lat-09",
    trickTag: "Trik Samakan Basis 2",
    summary: "Ubah $4 = 2^2$ dan $8 = 2^3$, lalu langsung samakan pangkat kedua ruas.",
    steps: [
      {
        label: "Tulis pangkat dalam basis $2$:",
        math: "$$\\hlA{\\mathbf{2}}(x + 1) = \\hlB{\\mathbf{3}}(x - 1)$$",
      },
      {
        label: "Jabarkan dan pindahkan $x$:",
        math: "$$2x + 2 = 3x - 3 \\quad \\longrightarrow \\quad x = \\hlC{\\mathbf{5}}$$",
      },
    ],
    finalAnswer: "D · $5$",
    finalNote: "Cek cepat: $4^6 = 2^{12}$ sama dengan $8^4 = 2^{12}$.",
  },
  {
    questionId: "lat-10",
    trickTag: "Selisih Kuadrat Instan",
    summary:
      "Perkalian sekawan $(a + b)(a - b)$ cukup kuadratkan depan dikurangi kuadrat belakang.",
    steps: [
      {
        label: "Terapkan $(a + b)(a - b) = a^2 - b^2$:",
        math: "$$L = (\\hlA{\\mathbf{5}} + \\hlB{\\sqrt{3}})(\\hlA{\\mathbf{5}} - \\hlB{\\sqrt{3}}) = \\hlA{\\mathbf{5}}^2 - (\\hlB{\\sqrt{3}})^2$$",
      },
      {
        label: "Hitung selisihnya:",
        math: "$$L = 25 - 3 = \\hlC{\\mathbf{22}\\text{ m}^2}$$",
      },
    ],
    finalAnswer: "B · $22\\text{ m}^2$",
  },
];
