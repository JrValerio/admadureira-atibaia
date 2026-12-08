import type { TrimestreEBD } from "@/data/ebd";
import {
  getClasseEbdInfo,
  getDiagnosticoProntidaoEditorialLicao,
  getLicaoReleaseWindowKey,
  isLicaoPubliclyAvailable,
} from "./ebd-utils";

/** Checagem operacional usada antes do deploy; não altera a publicação. */
export function inspecionarLicaoParaLancamento(
  trimestre: TrimestreEBD | null,
  numero: number,
  agora = new Date()
) {
  const bloqueios: string[] = [];
  const resultado = { bloqueios, dataAula: null as string | null, abreEm: null as string | null, publicaAgora: false };

  if (!trimestre) {
    bloqueios.push("Edição ainda não cadastrada; aguarda material conferido.");
    return resultado;
  }

  const licoes = trimestre.licoes.filter((licao) => licao.numero === numero);
  if (licoes.length !== 1) {
    bloqueios.push(licoes.length ? "Número de lição duplicado." : "Lição ainda não cadastrada.");
    return resultado;
  }

  const [licao] = licoes;
  resultado.dataAula = licao.data;
  const data = new Date(`${licao.data}T00:00:00Z`);
  const dataValida = /^\d{4}-\d{2}-\d{2}$/.test(licao.data) &&
    !Number.isNaN(data.getTime()) &&
    data.toISOString().slice(0, 10) === licao.data;

  if (dataValida) {
    // Sempre mostra a janela normal, mesmo se algum override tiver sido copiado.
    resultado.abreEm = getLicaoReleaseWindowKey({ data: licao.data });
  } else {
    bloqueios.push("Data da aula inválida; confira a data na fonte.");
  }

  if (!getClasseEbdInfo(trimestre.classe).publicadaNoSite) {
    bloqueios.push("A classe não está habilitada no site.");
  }
  if (trimestre.statusEditorial !== "partial" && trimestre.statusEditorial !== "published") {
    bloqueios.push("O trimestre precisa de status explícito partial ou published após revisão.");
  }
  if (licao.statusEditorial !== "published") {
    bloqueios.push("A lição precisa de status explícito published após revisão.");
  }
  if (licao.dataLiberacaoPublica !== undefined) {
    bloqueios.push("A lição tem uma exceção de calendário; a janela normal exige remover dataLiberacaoPublica.");
  }
  if (licao.publico !== trimestre.classe || licao.slug !== `licao-${numero}`) {
    bloqueios.push("Classe ou endereço da lição diverge do trimestre.");
  }

  const subsidio = licao.subsidioAdultos ?? licao.subsidioJovens;
  if (!subsidio?.desenvolvimento.length) {
    bloqueios.push("Subsídio completo do professor não preenchido.");
  }
  if (subsidio && (
    subsidio.cabecalho.numero !== numero ||
    subsidio.cabecalho.data !== licao.data ||
    subsidio.cabecalho.titulo !== licao.titulo
  )) {
    bloqueios.push("Número, data ou título do cabeçalho diverge da lição.");
  }

  bloqueios.push(...getDiagnosticoProntidaoEditorialLicao(trimestre, licao).pendencias);
  resultado.publicaAgora = dataValida && isLicaoPubliclyAvailable(trimestre, licao, agora);
  return resultado;
}
