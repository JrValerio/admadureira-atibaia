import type { ReactNode } from "react";
import BibleReferenceText from "@/components/biblia/BibleReferenceText";
import type {
  ClasseEBDInfo,
  LicaoEBD,
  ListaItem,
  TopicoConteudo,
  TopicoJovens,
  TrimestreEBD,
} from "@/data/ebd";
import { getEbdPrintRoute } from "@/lib/ebd-print";
import {
  getAdultLessonStructure,
  getLessonHighlightText,
  getLessonObjectives,
  getLessonPrimaryReading,
  getLessonPrimaryText,
  getLessonStructure,
  getYoungLessonStructure,
} from "@/lib/ebd-lesson-structure";
import { EbdPrintDocumentLayout, EbdPrintSheet } from "./EbdPrintLayout";

type EbdPrintDocumentProps = {
  classeInfo: ClasseEBDInfo;
  trimestre: TrimestreEBD;
  licao: LicaoEBD;
};

type PrintableSection = {
  key: string;
  title: string;
  content: ReactNode;
};

function PrintBibleText({ text }: { text: string }) {
  return (
    <BibleReferenceText
      text={text}
      renderLinks={false}
      linkClassName="font-medium text-[#212121]"
    />
  );
}

function truncateText(text: string, max: number) {
  if (text.length <= max) {
    return text;
  }

  const truncated = text.slice(0, max);
  const lastSpace = truncated.lastIndexOf(" ");

  return `${truncated.slice(0, lastSpace > 0 ? lastSpace : max).trim()}...`;
}

function topicosToListaItems(licao: LicaoEBD) {
  return licao.topicos.map((topico) => ({
    titulo: topico.titulo,
    conteudo:
      topico.conteudo[0] ??
      "Desenvolva este tópico em aula com base bíblica e aplicação prática.",
  }));
}

function PrintSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mb-3.5">
      <h3 className="font-acme text-[0.98rem] tracking-wide text-[#212121]">
        {title}
      </h3>
      <div className="mt-1.5 space-y-1 text-[10.3px] leading-[1.36] text-[#333]">
        {children}
      </div>
    </section>
  );
}

function PrintParagraph({
  label,
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <p className="text-[10.3px] leading-[1.36] text-[#333]">
      {label ? <strong className="text-[#212121]">{label}: </strong> : null}
      {children}
    </p>
  );
}

function PrintBulletList({ items }: { items?: string[] }) {
  if (!items?.length) {
    return null;
  }

  return (
    <ul className="ml-4.5 list-disc space-y-0.5 text-[10.3px] leading-[1.34] text-[#333] marker:text-text-accent">
      {items.map((item, index) => (
        <li key={`${index}-${item.slice(0, 30)}`}>
          <PrintBibleText text={item} />
        </li>
      ))}
    </ul>
  );
}

function PrintOrderedList({ items }: { items?: ListaItem[] }) {
  if (!items?.length) {
    return null;
  }

  return (
    <ol className="ml-4.5 list-decimal space-y-0.5 text-[10.3px] leading-[1.34] text-[#333] marker:font-semibold marker:text-text-accent">
      {items.map((item, index) => (
        <li key={`${index}-${item.titulo ?? "item"}`}>
          {item.titulo ? (
            <strong className="text-[#212121]">{item.titulo}: </strong>
          ) : null}
          <PrintBibleText text={item.conteudo} />
        </li>
      ))}
    </ol>
  );
}

function adultTopicoSection(topico: TopicoConteudo): PrintableSection {
  return {
    key: `adult-topico-${topico.id}`,
    title: topico.titulo,
    content: (
      <>
        {topico.sinopse ? (
          <PrintParagraph label="Sinopse">
            <PrintBibleText text={topico.sinopse} />
          </PrintParagraph>
        ) : null}

        {topico.explicacaoBiblica?.length ? (
          <>
            <p className="ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
              Explicação bíblica
            </p>
            <PrintBulletList items={topico.explicacaoBiblica} />
          </>
        ) : null}

        {topico.aprofundamentoDoutrinario?.length ? (
          <>
            <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
              Aprofundamento doutrinário
            </p>
            <PrintBulletList items={topico.aprofundamentoDoutrinario} />
          </>
        ) : null}

        {topico.aplicacaoPratica?.length ? (
          <>
            <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
              Aplicação prática
            </p>
            <PrintBulletList items={topico.aplicacaoPratica} />
          </>
        ) : null}

        {topico.referenciasCruzadas?.length ? (
          <>
            <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
              Referências cruzadas
            </p>
            <PrintOrderedList
              items={topico.referenciasCruzadas.map((item) => ({
                titulo: item.referencia,
                conteudo: item.descricao ?? "Referência de apoio à aula.",
              }))}
            />
          </>
        ) : null}
      </>
    ),
  };
}

function youngTopicoSection(topico: TopicoJovens): PrintableSection {
  return {
    key: `young-topico-${topico.id}`,
    title: topico.titulo,
    content: (
      <>
        {topico.sinopse ? (
          <PrintParagraph label="Sinopse">
            <PrintBibleText text={topico.sinopse} />
          </PrintParagraph>
        ) : null}

        {topico.explicacaoBiblica?.length ? (
          <>
            <p className="ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
              Desenvolvimento
            </p>
            <PrintBulletList items={topico.explicacaoBiblica} />
          </>
        ) : null}

        {topico.aplicacaoPratica?.length ? (
          <>
            <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
              Aplicação prática
            </p>
            <PrintBulletList items={topico.aplicacaoPratica} />
          </>
        ) : null}

        {topico.pense ? (
          <PrintParagraph label="Pense">
            <PrintBibleText text={topico.pense} />
          </PrintParagraph>
        ) : null}

        {topico.pontoImportante ? (
          <PrintParagraph label="Ponto importante">
            <PrintBibleText text={topico.pontoImportante} />
          </PrintParagraph>
        ) : null}
      </>
    ),
  };
}

function getSummarySections(
  classeInfo: ClasseEBDInfo,
  trimestre: TrimestreEBD,
  licao: LicaoEBD
): PrintableSection[] {
  const lessonStructure = getLessonStructure(classeInfo, trimestre, licao);
  const lessonPrimaryText = getLessonPrimaryText(lessonStructure) ?? "A confirmar";
  const lessonHighlight = getLessonHighlightText(lessonStructure) ?? licao.resumo;
  const lessonPrimaryReading = getLessonPrimaryReading(lessonStructure);
  const lessonObjectives = getLessonObjectives(lessonStructure);
  const lessonOutline =
    lessonStructure?.esboco?.length ? lessonStructure.esboco : topicosToListaItems(licao);
  const weeklyReadingItems =
    lessonStructure?.tipo === "adultos"
      ? lessonStructure.leituraDiaria.map((item) => ({
          titulo: `${item.dia} · ${item.referencia}`,
          conteudo: item.tema ?? "Leitura de apoio à aula.",
        }))
      : lessonStructure?.tipo === "jovens"
        ? lessonStructure.leituraSemanal.map((item) => ({
          titulo: `${item.dia} · ${item.referencia}`,
          conteudo: item.foco ?? "Leitura de apoio à aula.",
        }))
        : [];

  const summaryHighlights: ListaItem[] =
    classeInfo.slug === "adultos" && licao.subsidioAdultos
      ? [
          ...(licao.subsidioAdultos.visaoGeral.ideiaCentral
            ? [
                {
                  titulo: "Ideia central",
                  conteudo: truncateText(
                    licao.subsidioAdultos.visaoGeral.ideiaCentral,
                    250
                  ),
                },
              ]
            : []),
          ...(licao.subsidioAdultos.visaoGeral.palavraChave
            ? [
                {
                  titulo: `Palavra-chave · ${licao.subsidioAdultos.visaoGeral.palavraChave.termo}`,
                  conteudo: truncateText(
                    licao.subsidioAdultos.visaoGeral.palavraChave.definicao ??
                      "Termo central da lição.",
                    220
                  ),
                },
              ]
            : []),
          ...licao.subsidioAdultos.desenvolvimento.slice(0, 3).map((topico) => ({
            titulo: topico.titulo,
            conteudo: truncateText(
              topico.sinopse ??
                topico.explicacaoBiblica?.[0] ??
                topico.aplicacaoPratica?.[0] ??
                "Desenvolva este tópico com apoio bíblico e aplicação prática.",
              220
            ),
          })),
        ]
      : classeInfo.slug === "jovens" && licao.subsidioJovens
        ? [
            ...(licao.subsidioJovens.cabecalho.resumoDaLicao
              ? [
                  {
                    titulo: "Resumo da lição",
                    conteudo: truncateText(
                    licao.subsidioJovens.cabecalho.resumoDaLicao,
                      240
                    ),
                  },
                ]
              : []),
            ...(licao.subsidioJovens.arranquePedagogico.orientacaoPedagogica
              ? [
                  {
                    titulo: "Orientação pedagógica",
                    conteudo: truncateText(
                    licao.subsidioJovens.arranquePedagogico.orientacaoPedagogica,
                      220
                    ),
                  },
                ]
              : []),
            ...licao.subsidioJovens.desenvolvimento.slice(0, 3).map((topico) => ({
              titulo: topico.titulo,
              conteudo: truncateText(
                topico.pontoImportante ??
                  topico.pense ??
                  topico.sinopse ??
                  topico.explicacaoBiblica?.[0] ??
                  "Leve a classe a relacionar o tema com decisões reais da semana.",
                220
              ),
            })),
          ]
        : [];

  const revisionHighlights =
    classeInfo.slug === "adultos"
      ? [
          ...(licao.subsidioAdultos?.revisao?.pontosChave ?? []),
          ...(licao.subsidioAdultos?.revisao?.perguntas ?? []),
        ]
      : [
          ...(licao.subsidioJovens?.revisao?.horaDaRevisao ?? []),
          ...(licao.subsidioJovens?.revisao?.quizCurto ?? []),
        ];

  return [
    {
      key: "summary-panorama",
      title: "Panorama e aplicação",
      content: (
        <>
          <PrintParagraph label={classeInfo.textoBaseLabel}>
            <PrintBibleText text={lessonPrimaryText} />
          </PrintParagraph>
          <PrintParagraph label={classeInfo.resumoDestaqueLabel}>
            <PrintBibleText text={lessonHighlight} />
          </PrintParagraph>
          <PrintParagraph label="Resumo da lição">
            <PrintBibleText text={licao.resumo} />
          </PrintParagraph>
          <PrintParagraph label="Aplicação prática">
            <PrintBibleText text={licao.aplicacao} />
          </PrintParagraph>
        </>
      ),
    },
    {
      key: "summary-planejamento",
      title: "Leitura bíblica e objetivos",
      content: (
        <>
          <p className="ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
            {classeInfo.leituraPrincipalLabel}
          </p>
          <PrintBulletList items={lessonPrimaryReading.slice(0, 6)} />

          <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
            Objetivos
          </p>
          <PrintBulletList items={lessonObjectives.slice(0, 6)} />
        </>
      ),
    },
    {
      key: "summary-esboco",
      title: "Esboço da aula",
      content: (
        <PrintOrderedList
          items={
            lessonOutline.slice(0, 4).map((item) => ({
              ...item,
              conteudo: truncateText(item.conteudo, 240),
            }))
          }
        />
      ),
    },
    {
      key: "summary-ritmo",
      title: "Ritmo da semana",
      content: (
        <PrintOrderedList
          items={weeklyReadingItems.slice(0, 6).map((item) => ({
            ...item,
            conteudo: truncateText(item.conteudo, 170),
          }))}
        />
      ),
    },
    {
      key: "summary-topicos",
      title: "Tópicos centrais",
      content: (
        <PrintOrderedList
          items={topicosToListaItems(licao).slice(0, 3).map((item) => ({
            ...item,
            conteudo: truncateText(item.conteudo, 280),
          }))}
        />
      ),
    },
    {
      key: "summary-subsidio",
      title: "Subsídio em foco",
      content: (
        <>
          {summaryHighlights.length ? (
            <>
              <p className="ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Destaques do subsídio
              </p>
              <PrintOrderedList items={summaryHighlights.slice(0, 5)} />
            </>
          ) : null}
        </>
      ),
    },
    {
      key: "summary-fechamento",
      title: "Revisão e apoio",
      content: (
        <>

          {licao.apoioProfessor?.length ? (
            <>
              <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Apoio ao professor
              </p>
              <PrintBulletList items={licao.apoioProfessor.slice(0, 5)} />
            </>
          ) : null}

          {revisionHighlights.length ? (
            <>
              <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Revisão rápida
              </p>
              <PrintBulletList items={revisionHighlights.slice(0, 5)} />
            </>
          ) : null}

          {licao.apoioAluno?.length ? (
            <>
              <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Para reforçar durante a semana
              </p>
              <PrintBulletList items={licao.apoioAluno.slice(0, 4)} />
            </>
          ) : null}
        </>
      ),
    },
  ];
}

function getAdultFullSections(
  classeInfo: ClasseEBDInfo,
  trimestre: TrimestreEBD,
  licao: LicaoEBD
): PrintableSection[] {
  const subsidio = licao.subsidioAdultos;

  if (!subsidio) {
    return [];
  }

  const structure = getAdultLessonStructure(classeInfo, trimestre, licao);
  const leituraDiariaItems = (subsidio.cabecalho.leituraDiaria ?? []).map(
    (item) => ({
      titulo: `${item.dia} · ${item.referencia}`,
      conteudo: item.tema ?? "Leitura de apoio à aula.",
    })
  );
  const leituraClasseItems = (subsidio.cabecalho.leituraBiblicaEmClasse ?? []).map(
    (referencia) => ({
      conteudo: referencia,
    })
  );

  return [
    {
      key: "adult-base",
      title: "Base da lição",
      content: (
        <>
          <PrintParagraph label="Texto áureo">
            <PrintBibleText text={structure.textoAureo ?? "A confirmar"} />
          </PrintParagraph>
          <PrintParagraph label="Verdade prática">
            <PrintBibleText text={structure.verdadePratica ?? licao.resumo} />
          </PrintParagraph>
          <PrintParagraph label="Resumo">
            <PrintBibleText text={licao.resumo} />
          </PrintParagraph>
          <PrintParagraph label="Aplicação prática">
            <PrintBibleText text={licao.aplicacao} />
          </PrintParagraph>
        </>
      ),
    },
    {
      key: "adult-planejamento",
      title: "Leitura, objetivos e esboço",
      content: (
        <>
          <p className="ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
            Leitura bíblica em classe
          </p>
          <PrintBulletList items={structure.leituraBiblicaEmClasse} />

          <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
            Objetivos
          </p>
          <PrintBulletList items={structure.objetivos} />

          <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
            Esboço da aula
          </p>
          <PrintOrderedList items={structure.esboco} />
        </>
      ),
    },
    {
      key: "adult-panorama",
      title: "Panorama da lição",
      content: (
        <>
          {subsidio.cabecalho.textoAureo ? (
            <PrintParagraph label="Texto áureo">
              <PrintBibleText text={subsidio.cabecalho.textoAureo} />
            </PrintParagraph>
          ) : null}

          {subsidio.cabecalho.verdadePratica ? (
            <PrintParagraph label="Verdade prática">
              <PrintBibleText text={subsidio.cabecalho.verdadePratica} />
            </PrintParagraph>
          ) : null}

          <PrintParagraph label="Resumo em um minuto">
            <PrintBibleText text={subsidio.visaoGeral.resumo} />
          </PrintParagraph>

          {subsidio.visaoGeral.ideiaCentral ? (
            <PrintParagraph label="Ideia central">
              <PrintBibleText text={subsidio.visaoGeral.ideiaCentral} />
            </PrintParagraph>
          ) : null}

          {subsidio.visaoGeral.palavraChave ? (
            <PrintParagraph
              label={`Palavra-chave · ${subsidio.visaoGeral.palavraChave.termo}`}
            >
              <PrintBibleText
                text={
                  subsidio.visaoGeral.palavraChave.definicao ??
                  "Termo central da lição."
                }
              />
            </PrintParagraph>
          ) : null}

          {subsidio.visaoGeral.objetivos?.length ? (
            <>
              <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Objetivos do subsídio
              </p>
              <PrintBulletList items={subsidio.visaoGeral.objetivos} />
            </>
          ) : null}

          {leituraClasseItems.length ? (
            <>
              <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Leitura bíblica em classe
              </p>
              <PrintOrderedList items={leituraClasseItems} />
            </>
          ) : null}
        </>
      ),
    },
    {
      key: "adult-leitura-diaria",
      title: "Leitura diária e preparação",
      content: (
        <>
          {leituraDiariaItems.length ? (
            <>
              <p className="ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Leitura diária
              </p>
              <PrintOrderedList items={leituraDiariaItems} />
            </>
          ) : null}

          {structure.hinosSugeridos.length ? (
            <>
              <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Hinos sugeridos
              </p>
              <PrintBulletList items={structure.hinosSugeridos} />
            </>
          ) : null}

          {licao.apoioProfessor?.length ? (
            <>
              <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Ênfase para a semana
              </p>
              <PrintBulletList items={licao.apoioProfessor.slice(0, 4)} />
            </>
          ) : null}
        </>
      ),
    },
    ...subsidio.desenvolvimento.map(adultTopicoSection),
    {
      key: "adult-apoio",
      title: "Condução da aula",
      content: (
        <>
          {subsidio.apoioProfessor.perguntaDeAbertura ? (
            <PrintParagraph label="Pergunta de abertura">
              <PrintBibleText text={subsidio.apoioProfessor.perguntaDeAbertura} />
            </PrintParagraph>
          ) : null}

          {subsidio.apoioProfessor.pontoSensivelDaAula ? (
            <PrintParagraph label="Ponto sensível da aula">
              <PrintBibleText text={subsidio.apoioProfessor.pontoSensivelDaAula} />
            </PrintParagraph>
          ) : null}

          {subsidio.apoioProfessor.erroComumDeInterpretacao ? (
            <PrintParagraph label="Erro comum de interpretação">
              <PrintBibleText
                text={subsidio.apoioProfessor.erroComumDeInterpretacao}
              />
            </PrintParagraph>
          ) : null}

          {subsidio.apoioProfessor.perguntasParaDebate?.length ? (
            <>
              <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Perguntas para debate
              </p>
              <PrintBulletList items={subsidio.apoioProfessor.perguntasParaDebate} />
            </>
          ) : null}

          {subsidio.apoioProfessor.sugestaoDeFechamento ? (
            <PrintParagraph label="Sugestão de fechamento">
              <PrintBibleText text={subsidio.apoioProfessor.sugestaoDeFechamento} />
            </PrintParagraph>
          ) : null}

          {licao.apoioProfessor?.length ? (
            <>
              <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Apoio ao professor
              </p>
              <PrintBulletList items={licao.apoioProfessor} />
            </>
          ) : null}

          {licao.apoioAluno?.length ? (
            <>
              <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Apoio ao aluno
              </p>
              <PrintBulletList items={licao.apoioAluno} />
            </>
          ) : null}
        </>
      ),
    },
    {
      key: "adult-aprofundamento",
      title: "Aprofundamento doutrinário",
      content: (
        <>
          {subsidio.aprofundamento?.contextoHistorico?.length ? (
            <>
              <p className="ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Contexto histórico
              </p>
              <PrintBulletList items={subsidio.aprofundamento.contextoHistorico} />
            </>
          ) : null}

          {subsidio.aprofundamento?.conceitoTeologico?.length ? (
            <>
              <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Conceito teológico
              </p>
              <PrintBulletList items={subsidio.aprofundamento.conceitoTeologico} />
            </>
          ) : null}

          {subsidio.aprofundamento?.notaDeVocabulario?.length ? (
            <>
              <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Nota de vocabulário
              </p>
              <PrintOrderedList items={subsidio.aprofundamento.notaDeVocabulario} />
            </>
          ) : null}
        </>
      ),
    },
    {
      key: "adult-leituras-complementares",
      title: "Para aprofundar",
      content: (
        <>

          {subsidio.aprofundamento?.leituraComplementar?.length ? (
            <>
              <p className="ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Para aprofundar
              </p>
              <PrintOrderedList items={subsidio.aprofundamento.leituraComplementar} />
            </>
          ) : null}
        </>
      ),
    },
    {
      key: "adult-vida-revisao",
      title: "Vida cristã e revisão",
      content: (
        <>

          {subsidio.vidaCrista?.oQueConfronta?.length ? (
            <>
              <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                O que confronta
              </p>
              <PrintBulletList items={subsidio.vidaCrista.oQueConfronta} />
            </>
          ) : null}

          {subsidio.vidaCrista?.oQueConsola?.length ? (
            <>
              <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                O que consola
              </p>
              <PrintBulletList items={subsidio.vidaCrista.oQueConsola} />
            </>
          ) : null}

          {subsidio.vidaCrista?.oQueExige?.length ? (
            <>
              <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                O que exige
              </p>
              <PrintBulletList items={subsidio.vidaCrista.oQueExige} />
            </>
          ) : null}

          {subsidio.vidaCrista?.oQueRevelaSobreDeus?.length ? (
            <>
              <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                O que revela sobre Deus
              </p>
              <PrintBulletList items={subsidio.vidaCrista.oQueRevelaSobreDeus} />
            </>
          ) : null}

          {subsidio.revisao?.pontosChave?.length ? (
            <>
              <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Pontos-chave
              </p>
              <PrintBulletList items={subsidio.revisao.pontosChave} />
            </>
          ) : null}

          {subsidio.revisao?.perguntas?.length ? (
            <>
              <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Perguntas
              </p>
              <PrintBulletList items={subsidio.revisao.perguntas} />
            </>
          ) : null}

          {subsidio.revisao?.fraseDeSintese ? (
            <PrintParagraph label="Frase de síntese">
              <PrintBibleText text={subsidio.revisao.fraseDeSintese} />
            </PrintParagraph>
          ) : null}
        </>
      ),
    },
  ];
}

function getYoungFullSections(
  classeInfo: ClasseEBDInfo,
  trimestre: TrimestreEBD,
  licao: LicaoEBD
): PrintableSection[] {
  const subsidio = licao.subsidioJovens;

  if (!subsidio) {
    return [];
  }

  const structure = getYoungLessonStructure(classeInfo, trimestre, licao);
  const leituraSemanalItems = (subsidio.cabecalho.leituraSemanal ?? []).map(
    (item) => ({
      titulo: `${item.dia} · ${item.referencia}`,
      conteudo: item.foco ?? "Leitura de apoio à aula.",
    })
  );

  return [
    {
      key: "young-base",
      title: "Base da lição",
      content: (
        <>
          <PrintParagraph label="Texto principal">
            <PrintBibleText text={structure.textoPrincipal ?? "A confirmar"} />
          </PrintParagraph>
          <PrintParagraph label="Resumo da lição">
            <PrintBibleText text={structure.resumoDaLicao ?? licao.resumo} />
          </PrintParagraph>
          <PrintParagraph label="Síntese">
            <PrintBibleText text={licao.resumo} />
          </PrintParagraph>
          <PrintParagraph label="Aplicação prática">
            <PrintBibleText text={licao.aplicacao} />
          </PrintParagraph>
        </>
      ),
    },
    {
      key: "young-planejamento",
      title: "Leitura, objetivos e esboço",
      content: (
        <>
          <p className="ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
            Texto bíblico
          </p>
          <PrintBulletList items={structure.textoBiblico} />

          <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
            Objetivos
          </p>
          <PrintBulletList items={structure.objetivos} />

          <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
            Esboço da aula
          </p>
          <PrintOrderedList items={structure.esboco} />
        </>
      ),
    },
    {
      key: "young-arranque",
      title: "Arranque pedagógico",
      content: (
        <>
          {structure.textoPrincipal ? (
            <PrintParagraph label="Texto principal">
              <PrintBibleText text={structure.textoPrincipal} />
            </PrintParagraph>
          ) : null}

          {structure.resumoDaLicao ? (
            <PrintParagraph label="Resumo da lição">
              <PrintBibleText text={structure.resumoDaLicao} />
            </PrintParagraph>
          ) : null}

          {structure.interacao ? (
            <PrintParagraph label="Interação">
              <PrintBibleText text={structure.interacao} />
            </PrintParagraph>
          ) : null}

          {structure.orientacaoPedagogica ? (
            <PrintParagraph label="Orientação pedagógica">
              <PrintBibleText text={structure.orientacaoPedagogica} />
            </PrintParagraph>
          ) : null}
        </>
      ),
    },
    {
      key: "young-arranque-leitura",
      title: "Objetivos e leitura semanal",
      content: (
        <>
          {structure.objetivos.length ? (
            <>
              <p className="ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Objetivos
              </p>
              <PrintBulletList items={structure.objetivos} />
            </>
          ) : null}

          {leituraSemanalItems.length ? (
            <>
              <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Leitura semanal
              </p>
              <PrintOrderedList items={leituraSemanalItems} />
            </>
          ) : null}
        </>
      ),
    },
    ...subsidio.desenvolvimento.map(youngTopicoSection),
    {
      key: "young-apoio",
      title: "Condução da aula",
      content: (
        <>
          {subsidio.apoioProfessor.quebraGelo ? (
            <PrintParagraph label="Quebra-gelo">
              <PrintBibleText text={subsidio.apoioProfessor.quebraGelo} />
            </PrintParagraph>
          ) : null}

          {subsidio.apoioProfessor.perguntaChave ? (
            <PrintParagraph label="Pergunta-chave">
              <PrintBibleText text={subsidio.apoioProfessor.perguntaChave} />
            </PrintParagraph>
          ) : null}

          {subsidio.apoioProfessor.dificuldadeProvavelDaClasse ? (
            <PrintParagraph label="Dificuldade provável da classe">
              <PrintBibleText
                text={subsidio.apoioProfessor.dificuldadeProvavelDaClasse}
              />
            </PrintParagraph>
          ) : null}

          {subsidio.apoioProfessor.conducaoDaConversa?.length ? (
            <>
              <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Condução da conversa
              </p>
              <PrintBulletList items={subsidio.apoioProfessor.conducaoDaConversa} />
            </>
          ) : null}

          {subsidio.apoioProfessor.fechamento ? (
            <PrintParagraph label="Fechamento">
              <PrintBibleText text={subsidio.apoioProfessor.fechamento} />
            </PrintParagraph>
          ) : null}

          {licao.apoioProfessor?.length ? (
            <>
              <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Apoio ao professor
              </p>
              <PrintBulletList items={licao.apoioProfessor} />
            </>
          ) : null}

          {licao.apoioAluno?.length ? (
            <>
              <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Apoio ao aluno
              </p>
              <PrintBulletList items={licao.apoioAluno} />
            </>
          ) : null}
        </>
      ),
    },
    {
      key: "young-aprofundamento",
      title: "Aprofundamento",
      content: (
        <>
          {subsidio.aprofundamentoOpcional?.notaDoutrinariaCurta?.length ? (
            <>
              <p className="ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Nota doutrinária
              </p>
              <PrintBulletList
                items={subsidio.aprofundamentoOpcional.notaDoutrinariaCurta}
              />
            </>
          ) : null}

          {subsidio.aprofundamentoOpcional?.contextoBiblico?.length ? (
            <>
              <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Contexto bíblico
              </p>
              <PrintBulletList items={subsidio.aprofundamentoOpcional.contextoBiblico} />
            </>
          ) : null}

          {subsidio.aprofundamentoOpcional?.conexaoComVidaCrista?.length ? (
            <>
              <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Conexão com a vida cristã
              </p>
              <PrintBulletList
                items={subsidio.aprofundamentoOpcional.conexaoComVidaCrista}
              />
            </>
          ) : null}
        </>
      ),
    },
    {
      key: "young-revisao",
      title: "Revisão e fechamento",
      content: (
        <>
          {structure.horaDaRevisao.length ? (
            <>
              <p className="ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Hora da revisão
              </p>
              <PrintBulletList items={structure.horaDaRevisao} />
            </>
          ) : null}

          {subsidio.revisao?.quizCurto?.length ? (
            <>
              <p className="mt-2 ebd-print-subheading text-[10px] font-semibold uppercase tracking-[0.18em] text-text-accent">
                Quiz curto
              </p>
              <PrintBulletList items={subsidio.revisao.quizCurto} />
            </>
          ) : null}

          {subsidio.revisao?.conclusao ? (
            <PrintParagraph label="Conclusão">
              <PrintBibleText text={subsidio.revisao.conclusao} />
            </PrintParagraph>
          ) : null}
        </>
      ),
    },
  ];
}

export function EbdLessonSummaryPrintDocument({
  classeInfo,
  trimestre,
  licao,
}: EbdPrintDocumentProps) {
  const backHref = `/ebd/${classeInfo.slug}/${trimestre.slug}/${licao.slug}`;
  const sections = getSummarySections(classeInfo, trimestre, licao);

  return (
    <EbdPrintDocumentLayout
      title={`Resumo da lição ${licao.numero}`}
      backHref={backHref}
      alternateHref={getEbdPrintRoute(
        classeInfo.slug,
        trimestre.slug,
        licao.slug,
        "pdf-completo"
      )}
      alternateLabel="Abrir subsídio completo"
    >
      <EbdPrintSheet
        modeLabel="Resumo da lição"
        classeInfo={classeInfo}
        trimestreLabel={trimestre.rotulo}
        licao={licao}
      >
        {sections.map((section) => (
          <PrintSection key={section.key} title={section.title}>
            {section.content}
          </PrintSection>
        ))}
      </EbdPrintSheet>
    </EbdPrintDocumentLayout>
  );
}

export function EbdLessonFullPrintDocument({
  classeInfo,
  trimestre,
  licao,
}: EbdPrintDocumentProps) {
  const backHref = `/ebd/${classeInfo.slug}/${trimestre.slug}/${licao.slug}`;
  const sections =
    classeInfo.slug === "adultos"
      ? getAdultFullSections(classeInfo, trimestre, licao)
      : getYoungFullSections(classeInfo, trimestre, licao);

  return (
    <EbdPrintDocumentLayout
      title={`Subsídio completo · Lição ${licao.numero}`}
      backHref={backHref}
      alternateHref={getEbdPrintRoute(
        classeInfo.slug,
        trimestre.slug,
        licao.slug,
        "pdf-resumo"
      )}
      alternateLabel="Abrir resumo da lição"
    >
      <EbdPrintSheet
        modeLabel="Subsídio completo"
        classeInfo={classeInfo}
        trimestreLabel={trimestre.rotulo}
        licao={licao}
      >
        {sections.map((section) => (
          <PrintSection key={section.key} title={section.title}>
            {section.content}
          </PrintSection>
        ))}
      </EbdPrintSheet>
    </EbdPrintDocumentLayout>
  );
}
