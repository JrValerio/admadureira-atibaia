const ARTES = "/programacao/eventos/santa-ceia-12-12-2026";

export const SANTA_CEIA_12_12_2026 = {
  slug: "santa-ceia-12-12-2026",
  path: "/eventos/santa-ceia-12-12-2026",
  titulo: "Última Santa Ceia de 2026",
  inicioIso: "2026-12-12T19:00:00-03:00",
  // A arte não informa o término; duração estimada para tirar o slide da home.
  fimIso: "2026-12-12T21:30:00-03:00",
  artes: {
    feed: `${ARTES}/arte.jpg`,
    // Faixa 2172x724 do carrossel da home.
    hero: `${ARTES}/hero.webp`,
  },
  preletor: {
    nome: "Pr. Ângelo Monteiro Galvão",
    cargo: "pastor presidente da Igreja ADBEMM",
    bio: "Pregador do Evangelho, o Pr. Ângelo Galvão é pastor presidente da Igreja ADBEMM e vem a Atibaia para ministrar a Palavra na última Ceia do ano.",
    foto: `${ARTES}/preletor.webp`,
    instagram: "https://www.instagram.com/prangelogalvaooficial/",
  },
} as const;
