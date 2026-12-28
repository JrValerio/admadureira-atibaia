import Link from "next/link";
import { isSemanaViradaLocal } from "@/data/semana-virada-2027";
import { programacaoSemanal, type ItemSemanal } from "@/data/agenda";
import { Card, Section, SectionTitle } from "@/components/ui";
import { getSaoPauloDate } from "@/lib/date-utils";
import { aplicarExcecoesDaSemana } from "@/lib/programacao-excecoes";

type GrupoCulto = {
  dia: string;
  horarios: Array<{ hora: string; nome: string; slug?: string }>;
};

const ordemCultos = [
  "Segunda a Sexta",
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Domingo",
] as const;

function agruparCultosPorDia(itens: ReadonlyArray<ItemSemanal>): GrupoCulto[] {
  const grupos = new Map<string, GrupoCulto["horarios"]>();

  itens.forEach((item) => {
    if (!item.horario) {
      return;
    }

    if (
      process.env.NODE_ENV === "development" &&
      !ordemCultos.includes(item.dia as (typeof ordemCultos)[number])
    ) {
      console.warn(`[Cultos] dia nao mapeado em ordemCultos: "${item.dia}"`);
    }

    const atuais = grupos.get(item.dia) ?? [];
    atuais.push({
      hora: item.horario,
      nome: item.titulo,
      slug: item.slug,
    });
    grupos.set(item.dia, atuais);
  });

  return ordemCultos.reduce<GrupoCulto[]>((resultado, dia) => {
    const horarios = grupos.get(dia);
    if (!horarios?.length) return resultado;

    resultado.push({ dia, horarios });
    return resultado;
  }, []);
}

const eventosEspeciais = [
  { nome: "Reunião de Ministério", detalhe: "1ª segunda do mês" },
  { nome: "Santa Ceia", detalhe: "2º sábado do mês" },
  { nome: "Reunião de Obreiros", detalhe: "3º sábado do mês" },
  { nome: "Culto com a Mocidade", detalhe: "4º sábado do mês" },
];

export default function Cultos() {
  // Exceções por data (atividade suspensa ou alterada) valem para a semana em curso.
  const referencia = getSaoPauloDate();
  const semanaVirada = isSemanaViradaLocal(referencia);
  const cultos = agruparCultosPorDia(aplicarExcecoesDaSemana(programacaoSemanal, referencia));

  return (
    <Section id="cultos" bg="cream" density="dense">
      <SectionTitle
        eyebrow="Programação"
        eyebrowVariant="gold"
        title="Horários de Culto"
        density="dense"
        descriptionWidth="narrow"
        divider
        description={semanaVirada ? "Programação especial de 28 de dezembro a 3 de janeiro. Nesta semana, teremos apenas os quatro cultos abaixo." : "Programação semanal completa dos cultos e encontros realizados na sede da igreja. Consulte os dias e horários e participe conosco dos momentos de oração, ensino e adoração."}
      />

      <div className="mb-7 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:mb-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4 xl:gap-5">
        {cultos.map((culto) => (
          <Card
            key={culto.dia}
            className="h-full border border-black/5 bg-white p-4"
          >
            <h3 className="mb-2 font-acme text-[15px] tracking-wide text-[#212121] sm:mb-3 sm:text-lg">
              {culto.dia}
            </h3>
            <ul className="space-y-2.5">
              {culto.horarios.map((horario) => (
                <li
                  key={`${culto.dia}-${horario.hora}-${horario.nome}`}
                  className="border-t border-black/5 pt-2 first:border-t-0 first:pt-0"
                >
                  {horario.slug ? (
                    <Link
                      href={`/programacao/${horario.slug}`}
                      className="block rounded-lg transition-colors hover:text-brand-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffa726] focus-visible:ring-offset-1"
                    >
                      <p className="text-[16px] font-bold tracking-wide text-[#212121]">
                        {horario.hora}
                      </p>
                      <p className="mt-0.5 text-[14px] leading-relaxed text-[#5f5f5f]">
                        {horario.nome}
                      </p>
                    </Link>
                  ) : (
                    <>
                      <p className="text-[16px] font-bold tracking-wide text-[#212121]">
                        {horario.hora}
                      </p>
                      <p className="mt-0.5 text-[14px] leading-relaxed text-[#5f5f5f]">
                        {horario.nome}
                      </p>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      {!semanaVirada && <div className="mb-7 sm:mb-8">
        <p className="ui-section-eyebrow ui-section-eyebrow--gold mb-4 text-center">
          Eventos Mensais
        </p>
        <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-row sm:justify-center sm:gap-6 lg:gap-8">
          {eventosEspeciais.map((evento) => (
            <div key={evento.nome} className="text-center">
              <p className="text-sm font-semibold text-[#212121]">
                {evento.nome}
              </p>
              <p className="mt-1 text-sm text-[#6c6c6c]">{evento.detalhe}</p>
            </div>
          ))}
        </div>
      </div>}

      <div className="text-center">
        <Link href="/programacao" className="ui-btn-primary">
          Ver programação semanal
        </Link>
      </div>
    </Section>
  );
}
