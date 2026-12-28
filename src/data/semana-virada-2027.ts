import type { ItemSemanal } from "@/data/agenda-types";

const pasta = "/programacao/semanas/2026-12-28";
const arte = (tipo: string, formato: "feed" | "hero") =>
  `${pasta}/virada-2027-${tipo}-${formato}.webp`;

export const AGENDA_VIRADA_POSTER = arte("agenda", "feed");
export const EBD_ABERTURA_POSTER = arte("ebd-abertura", "feed");

export const SEMANA_VIRADA = [
  {baseSlug:"culto-de-ensino",publicSlug:"culto-de-ensino",data:"2026-12-29",titulo:"Culto de Ensino",horario:"19h30",dia:"Terça-feira",poster:arte("ensino","feed"),hero:arte("ensino","hero"),youtube:"https://www.youtube.com/live/_HZTmhF0mrQ"},
  {baseSlug:"quinta-da-vitoria",publicSlug:"culto-da-virada-2027",data:"2026-12-31",titulo:"Culto da Virada 2027",horario:"22h00",dia:"Quinta-feira",poster:arte("virada","feed"),hero:arte("virada","hero"),youtube:"https://www.youtube.com/live/Xs2xkqQayIY"},
  {baseSlug:"escola-biblica-dominical",publicSlug:"escola-biblica-dominical",data:"2027-01-03",titulo:"Escola Bíblica Dominical (EBD)",horario:"09h00",dia:"Domingo",poster:arte("ebd","feed"),hero:arte("ebd","hero"),youtube:null},
  {baseSlug:"culto-da-familia",publicSlug:"culto-da-familia",data:"2027-01-03",titulo:"Culto da Família",horario:"18h30",dia:"Domingo",poster:arte("familia","feed"),hero:arte("familia","hero"),youtube:"https://www.youtube.com/live/fPL6TK5byio"},
] as const;

// Recebe a data civil já convertida para America/Sao_Paulo.
function chave(data: Date) {
  return `${data.getFullYear()}-${String(data.getMonth()+1).padStart(2,"0")}-${String(data.getDate()).padStart(2,"0")}`;
}
export function isSemanaViradaLocal(data: Date) {
  const dia = chave(data);
  return dia >= "2026-12-28" && dia <= "2027-01-03";
}
export function aplicarSemanaVirada(item: ItemSemanal, data: Date, somenteDia: boolean): ItemSemanal | null {
  const confirmada = SEMANA_VIRADA.find(c => c.baseSlug === item.slug && (!somenteDia || c.data === chave(data)));
  if (!confirmada) return null;
  const especifico = {...item, slug:confirmada.publicSlug, titulo:confirmada.titulo,
    horario:confirmada.horario, banner:confirmada.poster, ocorrenciaData:confirmada.data,
    recursos:[...(confirmada.youtube ? [{label:"Assista à transmissão no YouTube", href:confirmada.youtube}] : []), ...(item.recursos ?? [])]};
  if (confirmada.baseSlug === "quinta-da-vitoria") {
    return {...especifico,
      descricao:"Na quinta-feira, 31 de dezembro, às 22h, agradecemos ao Senhor pelo ano que termina e recebemos 2027 com fé, oração, louvor e a Palavra de Deus.",
      convite:"Comece 2027 na presença de Deus. Venha com sua família celebrar conosco na Igreja Sede.",
      campanha:undefined, baseBiblica:undefined, recursos:confirmada.youtube ? [{label:"Assista à transmissão no YouTube", href:confirmada.youtube}] : undefined};
  }
  if (confirmada.baseSlug === "escola-biblica-dominical") {
    return {...especifico,
      descricao:"Abertura do primeiro trimestre de 2027. Na classe de Adultos, o tema é Tornai para mim e Eu Tornarei para vós: Arrependimento, Restauração e o Reino de Cristo no Livro de Zacarias. Lição 1: O chamado ao arrependimento e à esperança. Leitura bíblica em classe: Zacarias 1.1–6. Encontro presencial, sem transmissão ao vivo.",
      convite:"Traga sua Bíblia e sua revista; venha aprender a Palavra de Deus conosco.",
      campanha:undefined};
  }
  return especifico;
}
