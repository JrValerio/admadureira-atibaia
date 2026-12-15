import { buildBibleReferenceHref } from "@/lib/bible-reference";

/**
 * Exceções por data da programação semanal: único lugar para registrar que
 * uma atividade fixa não acontece, ou muda de horário/título, num dia
 * específico (feriado, ensaio trocado, culto unificado).
 *
 * `slug` é o do item em `programacaoSemanal` (src/data/agenda.ts) e `data`
 * é o dia da ocorrência afetada, em "AAAA-MM-DD". O `motivo` aparece como
 * aviso na página de programação durante a semana da exceção.
 */
type ExcecaoBase = {
  slug: string;
  data: string;
  motivo: string;
  /** Página com os detalhes do que acontece no lugar (opcional). */
  href?: string;
};

export type ExcecaoProgramacao =
  | (ExcecaoBase & { acao: "suspender" })
  | (ExcecaoBase & { acao: "alterar"; horario?: string; titulo?: string });

export const excecoesProgramacao: ExcecaoProgramacao[] = [
  {
    slug: "culto-de-ensino",
    data: "2026-10-13",
    acao: "alterar",
    titulo:
      "Culto de Ensino — Série especial: Estudando o livro de Tiago (cap. 2)",
    motivo:
      "Nesta terça, 13/10: série especial Estudando o livro de Tiago, capítulo 2. Preletor: Pr. Marcos Jorge",
    href: buildBibleReferenceHref("Tiago 2") ?? "/espiritualidade/biblia",
  },
  {
    slug: "culto-de-ensino",
    data: "2026-10-20",
    acao: "alterar",
    titulo: "Culto de Ensino — Série especial: Estudando o livro de Tiago",
    motivo:
      "Nesta terça, 20/10: série especial Estudando o livro de Tiago. Preletor: Pr. Raimundo Martinez",
  },
  {
    slug: "culto-de-ensino",
    data: "2026-11-03",
    acao: "alterar",
    titulo: "Culto de Ensino — Série especial: Estudando o livro de Tiago",
    motivo:
      "Nesta terça, 03/11: série especial Estudando o livro de Tiago. Preletor: Pr. Jorge F. de Paula",
  },
  {
    slug: "culto-de-ensino",
    data: "2026-11-10",
    acao: "alterar",
    titulo: "Culto de Ensino — Série especial: Estudando o livro de Tiago",
    motivo:
      "Nesta terça, 10/11: série especial Estudando o livro de Tiago. Preletora: Miss. Amanda Teixeira",
  },
  {
    slug: "culto-de-ensino",
    data: "2026-11-17",
    acao: "alterar",
    titulo: "Culto de Ensino — Série especial: Estudando o livro de Tiago",
    motivo:
      "Nesta terça, 17/11: série especial Estudando o livro de Tiago. Preletor: Pr. Geraldo Marques",
  },
  {
    slug: "culto-de-ensino",
    data: "2026-11-24",
    acao: "alterar",
    titulo: "Culto de Ensino — Série especial: Estudando o livro de Tiago",
    motivo:
      "Nesta terça, 24/11: série especial Estudando o livro de Tiago. Preletor: Pb. Rafael Garcia",
  },
  {
    slug: "culto-de-ensino",
    data: "2026-12-08",
    acao: "alterar",
    titulo:
      "Culto de Ensino — Série especial: Estudando o livro de Tiago (cap. 5)",
    motivo:
      "Nesta terça, 08/12: série especial Estudando o livro de Tiago, capítulo 5 (versículos 13 a 20), com o tema Ajuda espiritual aos doentes de corpo e alma. Preletor: Pr. Everton",
    href: buildBibleReferenceHref("Tiago 5") ?? "/espiritualidade/biblia",
  },
  {
    slug: "quinta-da-vitoria",
    data: "2026-11-26",
    acao: "suspender",
    motivo: "Nesta quinta, 26/11, não haverá Culto da Vitória",
  },
  {
    slug: "tarde-de-libertacao",
    data: "2026-11-27",
    acao: "suspender",
    motivo:
      "Nesta sexta, 27/11, não haverá Culto de Libertação: às 19h começa o CONFADAT 2026",
    href: "/ministerios/confadat",
  },
  {
    slug: "ensaio-jovens-rios-de-uncao",
    data: "2026-10-18",
    acao: "suspender",
    motivo: "Neste domingo: Ensaio Geral da UMADAT às 13h",
    href: "/eventos/ensaio-geral-umadat-18-10-2026",
  },
  {
    slug: "escola-biblica-dominical",
    data: "2026-12-13",
    acao: "suspender",
    motivo:
      "Neste domingo, 13/12, às 9h, teremos Batismo e não haverá EBD presencial. Estude a lição 11, A bênção final de Moisés, em casa com sua família (Deuteronômio 33).",
  },
  {
    slug: "ensaio-das-irmas",
    data: "2026-12-16",
    acao: "suspender",
    motivo: "Nesta quarta-feira, 16/12, não haverá ensaio das irmãs.",
  },
];
