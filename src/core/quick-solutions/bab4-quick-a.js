/** @typedef {import("../types.js").QuickSolution} QuickSolution */

/** @type {QuickSolution[]} */
export const BAB4_QUICK_A = [
  {
    questionId: "lat-11",
    trickTag: "Trik Tarik Pangkat Prima",
    summary:
      "Rumus kilat ${}^{a^m}\\log a^n = \\frac{n}{m}$: samakan basis dan numerus ke pangkat $2$, lalu ambil pecahan pangkat kanan per kiri.",
    steps: [
      {
        label: "Ubah $8$ dan $32$ ke basis prima $2$:",
        math: "$${}^{2^{\\hlA{\\mathbf{3}}}}\\log 2^{\\hlB{\\mathbf{5}}}$$",
      },
      {
        label: "Tarik pangkat numerus ke atas, pangkat basis ke bawah:",
        math: "$$\\frac{\\hlB{\\mathbf{5}}}{\\hlA{\\mathbf{3}}} \\cdot {}^2\\log 2 = \\hlC{\\frac{5}{3}}$$",
      },
    ],
    finalAnswer: "C · $\\dfrac{5}{3}$",
  },
  {
    questionId: "lat-12",
    trickTag: "Trik Samakan Basis Pangkat",
    summary:
      "Pakai sifat $a^{{}^a\\log b} = b$: ubah $9 = 3^2$ dan $25 = 5^2$, lalu keluarkan pangkat $2$-nya.",
    steps: [
      {
        label:
          "Ubah $9 = 3^{\\hlA{\\mathbf{2}}}$ dan $25 = 5^{\\hlB{\\mathbf{2}}}$, lalu pakai $a^{{}^a\\log b} = b$:",
        math: "$$\\begin{aligned} (3^{\\hlA{\\mathbf{2}}})^{{}^3\\log 2} + (5^{\\hlB{\\mathbf{2}}})^{{}^5\\log 3} &= (3^{{}^3\\log 2})^{\\hlA{\\mathbf{2}}} + (5^{{}^5\\log 3})^{\\hlB{\\mathbf{2}}} \\\\ &= 2^{\\hlA{\\mathbf{2}}} + 3^{\\hlB{\\mathbf{2}}} \\end{aligned}$$",
      },
      {
        label: "Hitung jumlah kuadratnya:",
        math: "$$4 + 9 = \\hlC{\\mathbf{13}}$$",
      },
    ],
    finalAnswer: "$13$",
  },
  {
    questionId: "lat-13",
    trickTag: "Trik Coret Rantai Logaritma",
    summary:
      "Pakai sifat rantai ${}^a\\log b \\cdot {}^b\\log c = {}^a\\log c$: tarik semua pangkat ke depan, lalu coret angka yang nyambung.",
    steps: [
      {
        label: "Tulis numerus sebagai pangkat prima:",
        math: "$${}^2\\log 5^{\\hlB{\\mathbf{2}}} \\cdot {}^5\\log 3^{\\hlB{\\mathbf{2}}} \\cdot {}^3\\log 2^{\\hlB{\\mathbf{4}}}$$",
      },
      {
        label: "Kalikan semua pangkat & coret rantai $\\hlX{5}, \\hlX{3}, \\hlX{2}$:",
        math: "$$(\\hlB{\\mathbf{2}} \\cdot \\hlB{\\mathbf{2}} \\cdot \\hlB{\\mathbf{4}}) \\cdot ({}^2\\log \\hlX{5} \\cdot {}^{\\hlX{5}}\\log \\hlX{3} \\cdot {}^{\\hlX{3}}\\log 2) = 16 \\cdot 1 = \\hlC{\\mathbf{16}}$$",
      },
    ],
    finalAnswer: "$16$",
  },
  {
    questionId: "lat-14",
    trickTag: "Trik Eliminasi Cepat PGK",
    layout: "two-col",
    summary:
      "Coret dulu pernyataan yang jelas salah ($\\log 1 = 0$ dan $10\\times 15 = 150$), lalu pastikan sisanya.",
    steps: [
      {
        label: "Eliminasi D & C (Salah):",
        math: "$$\\text{D: } {}^4\\log 1 = \\hlX{\\mathbf{0}} \\neq 4,\\quad \\text{C: } {}^5\\log \\hlX{150} \\neq 2$$",
      },
      {
        label: "Pastikan A (Benar):",
        math: "$${}^3\\log\\frac{81}{3} = {}^3\\log 27 = \\hlC{\\mathbf{3}}$$",
      },
      {
        label: "Pastikan B (Benar):",
        math: "$${}^2\\log\\frac{12 \\cdot 4}{3} = {}^2\\log 16 = \\hlC{\\mathbf{4}}$$",
      },
    ],
    finalAnswer: "A dan B",
  },
  {
    questionId: "lat-15",
    trickTag: "Trik Faktorisasi Prima",
    summary:
      "Pecah $36$ jadi faktor prima $2$ dan $3$: pangkatnya langsung jadi koefisien $p$ dan $q$.",
    steps: [
      {
        label: "Faktorkan numerus $36$:",
        math: "$$36 = 4 \\cdot 9 = 2^{\\hlA{\\mathbf{2}}} \\cdot 3^{\\hlB{\\mathbf{2}}}$$",
      },
      {
        label: "Ganti $2 \\to p$ dan $3 \\to q$, kali jadi tambah:",
        math: "$${}^5\\log(2^{\\hlA{\\mathbf{2}}} \\cdot 3^{\\hlB{\\mathbf{2}}}) = \\hlC{\\mathbf{2}p + \\mathbf{2}q}$$",
      },
    ],
    finalAnswer: "D · $2p + 2q$",
  },
];
