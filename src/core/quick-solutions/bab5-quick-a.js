/** @typedef {import("../types.js").QuickSolution} QuickSolution */

/** @type {QuickSolution[]} */
export const BAB5_QUICK_A = [
  {
    questionId: "lat-31",
    trickTag: "Trik Vieta Cek Opsi",
    summary:
      "Tak perlu faktorkan manual: cek opsi mana yang jumlahnya $-b/a = +3$ dan hasil kalinya $-18$.",
    steps: [
      {
        label: "Baca target jumlah & kali langsung dari $x^2 - 3x - 18 = 0$:",
        math: "$$x_1 + x_2 = \\hlA{\\mathbf{+3}},\\qquad x_1 \\cdot x_2 = \\hlB{\\mathbf{-18}}$$",
      },
      {
        label: "Cek opsi: hanya B yang jumlahnya $+3$ dan kalinya $-18$:",
        math: "$$(-3) + 6 = \\hlA{\\mathbf{+3}},\\quad (-3)(6) = \\hlB{\\mathbf{-18}} \\;\\to\\; \\hlC{-3,\\; 6}$$",
      },
    ],
    finalAnswer: "B · $-3$ atau $6$",
  },
  {
    questionId: "lat-32",
    trickTag: "Trik Setengah −b & Akar Cepat",
    summary:
      "Untuk $x^2 + bx + c = 0$ ($a = 1$), rumus kilat akarnya $x = h \\pm \\sqrt{h^2 - c}$ dengan pusat $h = -\\frac{b}{2}$.",
    steps: [
      {
        label: "Tentukan pusat $h = -\\frac{b}{2}$ (langsung eliminasi A, C, E):",
        math: "$$h = -\\frac{\\hlA{-8}}{2} = \\hlA{\\mathbf{4}}$$",
      },
      {
        label:
          "Masukkan $h = \\hlA{\\mathbf{4}}$ dan $c = \\hlB{\\mathbf{11}}$ ke rumus $x = h \\pm \\sqrt{h^2 - c}$:",
        math: "$$x = \\hlA{\\mathbf{4}} \\pm \\sqrt{\\hlA{\\mathbf{4}}^2 - \\hlB{\\mathbf{11}}} = \\hlA{\\mathbf{4}} \\pm \\sqrt{16 - 11} = \\hlC{4 \\pm \\sqrt{5}}$$",
      },
    ],
    finalAnswer: "B · $x = 4 \\pm \\sqrt{5}$",
    finalNote: "Asal rumus: melengkapkan kuadrat sempurna $(x - h)^2 = h^2 - c$.",
  },
  {
    questionId: "lat-33",
    trickTag: "Trik Faktor Cepat D = 0",
    summary:
      "Akar kembar artinya $D = 0$: langsung cari dua angka selisih $4$ yang hasil kalinya $60$.",
    steps: [
      {
        label: "Masukkan $D = b^2 - 4ac = 0$:",
        math: "$$p^2 - 4(p + 15) = 0 \\quad \\longrightarrow \\quad p^2 - \\hlA{\\mathbf{4}}p - \\hlB{\\mathbf{60}} = 0$$",
      },
      {
        label: "Pasangan selisih $4$ dan kali $60$ adalah $10$ dan $-6$; ambil $p > 0$:",
        math: "$$(p - \\hlC{\\mathbf{10}})(p + 6) = 0 \\quad \\longrightarrow \\quad p = \\hlC{\\mathbf{10}}$$",
      },
    ],
    finalAnswer: "$10$",
  },
  {
    questionId: "lat-34",
    trickTag: "Trik Eliminasi 2-Benar PGK",
    layout: "two-col",
    summary: "Bagi dulu dengan $a = 2$: begitu A dan D gugur, 2 jawaban benar otomatis B dan C!",
    steps: [
      {
        label: "Jumlah akar (B Benar, A Salah):",
        math: "$$x_1 + x_2 = -\\frac{-12}{\\hlA{\\mathbf{2}}} = \\hlC{\\mathbf{6}} \\quad (\\text{A } \\hlX{\\text{Salah}})$$",
      },
      {
        label: "Kali akar (D Salah — lupa bagi 2):",
        math: "$$x_1 x_2 = \\frac{7}{\\hlA{\\mathbf{2}}} \\neq \\hlX{7} \\quad (\\text{D } \\hlX{\\text{Salah}})$$",
      },
      {
        label: "Cek cepat C (keluarkan faktor $3$ dan $2$):",
        math: "$$\\begin{aligned} 3(x_1 + x_2) + 2(x_1 x_2) &= 3(\\mathbf{6}) + 2\\!\\left(\\frac{7}{2}\\right) \\\\ &= 18 + 7 = \\hlC{\\mathbf{25}} \\end{aligned}$$",
      },
    ],
    finalAnswer: "B dan C",
  },
  {
    questionId: "lat-35",
    trickTag: "Trik Eliminasi SPLDV (Vieta)",
    summary:
      "Dari Vieta didapat $t_1 + t_2 = 10$ dan $c = t_1 \\cdot t_2$; anggap $t_1 > t_2$ ($t_1 - t_2 = 4$), lalu eliminasi!",
    steps: [
      {
        label: "Jumlahkan kedua persamaan (eliminasi $t_2$):",
        math: "$$\\begin{array}{rcrcr} t_1 &+& t_2 &=& \\hlA{\\mathbf{10}} \\\\ t_1 &-& t_2 &=& \\hlB{\\mathbf{4}} \\\\ \\hline 2t_1 && &=& 14 \\end{array} \\quad \\longrightarrow \\quad t_1 = \\hlC{\\mathbf{7}}$$",
      },
      {
        label: "Cari $t_2$ dari $t_1 + t_2 = 10$, lalu kalikan ($c = t_1 \\cdot t_2$):",
        math: "$$t_2 = 10 - \\hlC{\\mathbf{7}} = \\mathbf{3} \\quad \\longrightarrow \\quad c = 7 \\times 3 = \\hlC{\\mathbf{21}}$$",
      },
    ],
    finalAnswer: "$21$",
    finalNote:
      "Jika dibalik ($t_2 - t_1 = 4$), angkanya hanya tertukar ($3$ dan $7$), hasil kali $c = 21$ tetap sama.",
  },
];
