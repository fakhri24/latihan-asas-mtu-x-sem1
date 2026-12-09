/** @typedef {import("../types.js").QuickSolution} QuickSolution */

/** @type {QuickSolution[]} */
export const BAB7_QUICK_B = [
  {
    questionId: "lat-26",
    trickTag: "Aturan Bulatan Penuh vs Kosong",
    layout: "two-col",
    summary:
      "Tanda $\\le$ selalu bulatan penuh ($\\bullet$), tanda $<$ bulatan kosong ($\\circ$), dan dua $\\bullet$ vertikal melanggar fungsi.",
    steps: [
      {
        label: "Pernyataan (1) — Benar:",
        math: "$$x = 2 \\text{ di } 0 \\le x \\le 2 \\;\\to\\; \\hlC{g(2) = 4}$$",
      },
      {
        label: "Pernyataan (2) — Benar:",
        math: "$$x > 2 \\text{ tak ikut } 2 \\;\\to\\; (2, 6)\\; \\hlC{\\circ}$$",
      },
      {
        label: "Pernyataan (3) — Salah:",
        math: "$$\\text{Dua } \\hlX{\\bullet} \\text{ di } x = 2 \\;\\to\\; \\hlX{\\text{bukan fungsi}}$$",
      },
    ],
    finalAnswer: "(1) Benar · (2) Benar · (3) Salah",
  },
  {
    questionId: "lat-27",
    trickTag: "Trik Uji 1 Angka (x = 4 km)",
    summary:
      "Hitung manual ongkos $4$ km (Rp15.000) untuk gugurkan A, D, E, lalu cek cabang awal $0 < x \\le 3$.",
    steps: [
      {
        label: "Target ongkos $x = 4$ km ($3$ km awal + $1$ km ekstra):",
        math: "$$f(\\hlA{\\mathbf{4}}) = 12.000 + 3.000(\\mathbf{1}) = \\hlC{15.000}$$",
      },
      {
        label: "Eliminasi dengan $f(4) = 15.000$ dan cek cabang awal ($0 < x \\le 3$):",
        math: "$$\\begin{aligned} x = 4 &:\\; \\text{A } \\hlX{24.000},\\quad \\text{D } \\hlX{18.000},\\quad \\text{E } \\hlX{3.000} \\\\ 0 < x \\le 3 &:\\; \\text{C } \\hlX{3.000x}\\text{ (bukan } 12.000\\text{)},\\quad \\text{B } \\hlC{\\text{cocok!}} \\end{aligned}$$",
      },
    ],
    finalAnswer: "B · $12.000 + 3.000(x - 3)$ untuk $x > 3$",
  },
  {
    questionId: "lat-28",
    trickTag: "Trik Diskon 10% = Kurang 1/10",
    summary:
      "Hitung jarak tambahan dulu ($12 - 4 = 8$ km), lalu diskon $10\\%$ cukup kurangi sepersepuluhnya.",
    steps: [
      {
        label: "Hitung tarif normal untuk $\\hlA{\\mathbf{8}}$ km tambahan:",
        math: "$$12.000 + \\hlA{\\mathbf{8}} \\times 2.500 = 12.000 + 20.000 = \\hlB{32.000}$$",
      },
      {
        label: "Diskon $10\\%$ = potong $\\hlX{3.200}$ langsung:",
        math: "$$\\hlB{32.000} - \\hlX{3.200} = \\hlC{\\text{Rp28.800,00}}$$",
      },
    ],
    finalAnswer: "B · Rp28.800,00",
  },
  {
    questionId: "lat-29",
    trickTag: "Trik Hitung Mundur Tarif",
    summary:
      "Cari kelebihan bayar dari tarif dasar, bagi tarif per km, lalu tambahkan kembali $3$ km awal.",
    steps: [
      {
        label: "Hitung selisih kelebihan bayar dari Rp15.000:",
        math: "$$39.000 - 15.000 = \\hlA{24.000}$$",
      },
      {
        label: "Bagi Rp3.000/km untuk jarak ekstra, lalu tambah $3$ km awal:",
        math: "$$\\frac{\\hlA{24.000}}{3.000} = \\hlB{\\mathbf{8}\\text{ km}} \\quad \\longrightarrow \\quad \\hlB{\\mathbf{8}} + 3 = \\hlC{\\mathbf{11}\\text{ km}}$$",
      },
    ],
    finalAnswer: "$11$ km",
  },
  {
    questionId: "lat-30",
    trickTag: "Trik Jebakan Plafon Maksimal",
    summary:
      "Cek cepat apakah tarif progresif menembus batas maksimal Rp20.000 — kalau lewat, langsung mentok!",
    steps: [
      {
        label: "Hitung tarif progresif $8$ jam ($1$ jam awal + $7$ jam ekstra):",
        math: "$$5.000 + \\hlA{\\mathbf{7}}(3.000) = 5.000 + 21.000 = \\hlX{26.000}$$",
      },
      {
        label: "Karena $\\hlX{26.000} > 20.000$, berlaku plafon harian:",
        math: "$$\\text{Biaya bayar} = \\hlC{\\text{Rp20.000,00}}$$",
      },
    ],
    finalAnswer: "B · Rp20.000,00",
  },
];
