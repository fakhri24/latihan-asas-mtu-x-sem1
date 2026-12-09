/** @typedef {import("../types.js").QuickSolution} QuickSolution */

/** @type {QuickSolution[]} */
export const BAB1_QUICK_A = [
  {
    questionId: "lat-01",
    summary: "Pisah koefisien dulu, lalu jumlahkan pangkat tiap huruf sejenis.",
    steps: [
      {
        label: "Hitung angka di depan:",
        math: "$$20 \\cdot \\frac{1}{\\hlA{\\mathbf{2^2}}} = 20 \\cdot \\frac{1}{\\hlA{\\mathbf{4}}} = \\hlC{\\mathbf{5}}$$",
      },
      {
        label: "Jumlahkan pangkat huruf $a$ dan $b$:",
        math: "$$a^{\\hlB{\\mathbf{5}} + (\\hlB{\\mathbf{-3}})} \\cdot b^{\\hlB{\\mathbf{4}} + (\\hlB{\\mathbf{-1}})} = a^{\\hlC{\\mathbf{2}}} b^{\\hlC{\\mathbf{3}}}$$",
      },
    ],
    finalAnswer: "B · $5a^2 b^3$",
  },
  {
    questionId: "lat-02",
    trickTag: "Trik Bagi 3 di Kepala",
    summary:
      "Semua akar kelipatan $\\sqrt{3}$: bagi angka di dalam akar dengan $3$, lalu tarik akarnya.",
    steps: [
      {
        label: "Bagi isi akar dengan $\\hlA{\\mathbf{3}}$:",
        math: "$$\\sqrt{\\mathbf{1}\\cdot 3} + \\sqrt{\\hlB{\\mathbf{4}}\\cdot 3} + \\sqrt{\\hlB{\\mathbf{25}}\\cdot 3} - \\sqrt{\\hlB{\\mathbf{9}}\\cdot 3}$$",
      },
      {
        label: "Tarik akarnya, lalu jumlah-kurang koefisien:",
        math: "$$(\\mathbf{1} + \\hlB{\\mathbf{2}} + \\hlB{\\mathbf{5}} - \\hlB{\\mathbf{3}})\\sqrt{3} = \\hlC{\\mathbf{5}\\sqrt{3}}$$",
      },
    ],
    finalAnswer: "C · $5\\sqrt{3}$",
  },
  {
    questionId: "lat-03",
    summary: "Ubah tiap bilangan jadi pangkat sesuai penyebut eksponennya dalam satu pecahan.",
    steps: [
      {
        label: "Kenali pasangan pangkatnya langsung:",
        math: "$$\\hlA{64^{\\frac{1}{3}}} = \\hlB{\\mathbf{4}},\\quad \\hlA{81^{\\frac{1}{4}}} = \\hlB{\\mathbf{3}},\\quad \\hlA{25^{\\frac{1}{2}}} = \\hlB{\\mathbf{5}},\\quad \\hlA{16^{\\frac{1}{2}}} = \\hlB{\\mathbf{4}}$$",
      },
      {
        label: "Masukkan langsung ke pecahan:",
        math: "$$\\frac{\\hlB{\\mathbf{4}} + \\hlB{\\mathbf{3}}}{\\hlB{\\mathbf{5}} - \\hlB{\\mathbf{4}}} = \\frac{7}{1} = \\hlC{\\mathbf{7}}$$",
      },
    ],
    finalAnswer: "$7$",
  },
  {
    questionId: "lat-04",
    summary:
      "Ubah basis negatif berpangkat genap jadi positif, lalu kurangkan pangkat atas dan bawah.",
    steps: [
      {
        label: "Gabungkan basis $(-3)$ dulu (pangkat genap = positif):",
        math: "$$(-3)^{\\hlB{\\mathbf{-3}} + \\hlB{\\mathbf{5}}} = (-3)^{\\hlB{\\mathbf{2}}} = \\hlA{3^{\\mathbf{2}}}$$",
      },
      {
        label: "Semua sudah basis $3$, langsung hitung pangkatnya:",
        math: "$$3^{(\\hlB{\\mathbf{4}} + \\hlB{\\mathbf{2}}) - (\\hlA{\\mathbf{2}} - \\hlA{\\mathbf{1}})} = 3^{6 - 1} = \\hlC{3^{\\mathbf{5}}}$$",
      },
    ],
    finalAnswer: "D · $3^5$",
  },
  {
    questionId: "lat-05",
    trickTag: "Trik Rasionalisasi Kilat",
    summary:
      "Rumus kilat rasionalisasi: $\\frac{k}{a - \\sqrt{b}} = \\frac{k}{a^2 - b}(a + \\sqrt{b})$ — cukup hitung $a^2 - b$ lalu balik tanda!",
    steps: [
      {
        label: "Hitung selisih kuadrat penyebut:",
        math: "$$\\hlA{\\mathbf{4}}^2 - (\\hlB{\\sqrt{11}})^2 = 16 - 11 = \\hlC{\\mathbf{5}}$$",
      },
      {
        label: "Bagi pembilang dengan $\\hlC{\\mathbf{5}}$, lalu balik tanda $(-)$ jadi $(+)$:",
        math: "$$\\frac{10}{\\hlC{\\mathbf{5}}}(4 \\hlB{+} \\sqrt{11}) = \\mathbf{2}(4 + \\sqrt{11}) = \\hlC{8 + 2\\sqrt{11}}$$",
      },
    ],
    finalAnswer: "C · $8 + 2\\sqrt{11}$",
  },
];
