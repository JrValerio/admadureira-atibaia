/** Arte da pasta semanal (public/programacao/semanas/YYYY-MM-DD), servida sem o otimizador. */
export function isArteSemanal(src: string): boolean {
  return src.startsWith("/programacao/semanas/");
}
