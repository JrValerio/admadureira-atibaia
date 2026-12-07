// shortcut: a cota do otimizador de imagens do Vercel (Hobby) acabou e imagem nova volta 402.
// Estas pastas já chegam comprimidas no commit e vão direto do arquivo. Apague a lista se o plano mudar.
const PASTAS_SEM_OTIMIZADOR = [
  "/programacao/semanas/",
  "/programacao/eventos/santa-ceia-12-12-2026/",
  "/banners/cultos/",
  "/programacao/eventos/batismo-13-12-2026/",
];

export function servirSemOtimizador(src: string): boolean {
  return PASTAS_SEM_OTIMIZADOR.some((pasta) => src.startsWith(pasta));
}
