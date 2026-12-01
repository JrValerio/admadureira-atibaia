/**
 * Vídeo de avisos da semana, mostrado no hero de /programacao.
 * Toda semana: suba o MP4 (720p) e a capa em public/programacao/avisos/
 * e troque os campos abaixo. Depois de `ate` o vídeo some sozinho.
 */
export const AVISOS_DA_SEMANA = {
  titulo: "Avisos da semana · 30 de novembro a 06 de dezembro",
  src: "/programacao/avisos/2026-11-30.mp4",
  poster: "/programacao/avisos/2026-11-30-capa.jpg",
  ate: "2026-12-06",
} as const;

/** Data de hoje em São Paulo, "YYYY-MM-DD". */
function hojeEmSaoPaulo(agora: Date): string {
  return agora.toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
}

export function getAvisosDaSemana(agora = new Date()) {
  return hojeEmSaoPaulo(agora) <= AVISOS_DA_SEMANA.ate ? AVISOS_DA_SEMANA : null;
}
