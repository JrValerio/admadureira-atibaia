// Curadoria de pré-aulas oficiais da CPAD, sem links de outros trimestres.
// Índices: https://www.escoladominical.com.br/videoaula-adultos/
//          https://www.escoladominical.com.br/videoaula-jovens/
// Cada ID foi conferido por número, classe, trimestre e canal no YouTube.
type ClasseComPreAula = "adultos" | "jovens";
const videos: Record<ClasseComPreAula, Partial<Record<number, string>>> = {
  adultos: {
    1: "kP3fG6W5KTo",
    2: "DymcPA-XZvQ",
    3: "z2TTrrJJFVo",
    4: "TXopd0nIVn8",
    5: "25ny_ka2Kbk",
    6: "0gltYwb3IKU",
    7: "JpifFB8qnaU",
    8: "7GNDy71ix9M",
    9: "CAwVI7LY_kE",
    10: "qh-adTGbjZY",
    11: "58lMobbFPW0",
    12: "NqMLLTZzHSo",
    13: "cCbu4XyNiNU",
  },
  jovens: {
    1: "fzlMFahCEDk",
    2: "xfmrtZon26I",
    3: "7LzTM_ekpzQ",
    4: "I6VFRFyOJEc",
    5: "dmX19c_FAts",
    6: "CVlC3nqvjOI",
    7: "iViO3mEOx8E",
    8: "lBW3N30LKHc",
    9: "Cr1fI834ei0",
    10: "9GL7NMmAmIM",
    11: "Lj0XP16mLBc",
    12: "Q7eeHg5l3NQ",
    13: "pheUAbHA0mc",
  },
};

export function getEbdPreAula(classe: string, edicao: string, numero: number): string | null {
  if (edicao !== "2026-4t" || (classe !== "adultos" && classe !== "jovens")) return null;
  const id = videos[classe][numero];
  return id ? `https://www.youtube.com/watch?v=${id}` : null;
}
