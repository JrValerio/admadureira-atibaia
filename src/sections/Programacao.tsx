import Link from "next/link";
import { getProgramacaoAnchorId } from "@/lib/programacao-anchor";
import { getBannerSemanal } from "@/lib/banner-semanal";
import {
  getAvisosProgramacaoSemanalAtual,
  getProgramacaoSemanalAtual,
} from "@/lib/programacao-semanal";
import { Section, SectionTitle } from "@/components/ui";
import QuadroSemanal from "@/sections/QuadroSemanal";
import CardMedia from "@/components/media/CardMedia";

type ProgramacaoProps = {
  showHeader?: boolean;
};

type CardSemanalProps = {
  dia: string;
  titulo: string;
  horario?: string;
  banner?: string;
  slug?: string;
  cancelado?: boolean;
  ocorrenciaData?: string;
};

const ordemProgramacaoDetalhada: Record<string, number> = {
  "Segunda a Sexta": 0,
  "Segunda, Quarta e Sexta": 1,
  "Segunda-feira": 1,
  "Terça-feira": 2,
  "Quarta-feira": 3,
  "Quinta-feira": 4,
  "Sexta-feira": 5,
  Sábado: 6,
  Domingo: 7,
};

function extrairOrdemHorario(horario?: string) {
  const match = horario?.match(/(\d{1,2})h(\d{2})?/);

  if (!match) {
    return Number.MAX_SAFE_INTEGER;
  }

  const horas = parseInt(match[1], 10);
  const minutos = match[2] ? parseInt(match[2], 10) : 0;

  return horas * 60 + minutos;
}

function extrairOrdemDia(dia: string) {
  return ordemProgramacaoDetalhada[dia] ?? Number.MAX_SAFE_INTEGER;
}

function CardSemanal({
  dia,
  titulo,
  horario,
  banner,
  slug,
  cancelado,
  ocorrenciaData,
}: CardSemanalProps) {
  const anchorId = getProgramacaoAnchorId({ dia, titulo });
  const resolvedBanner = banner ? getBannerSemanal(banner) : banner;
  const cardClassName =
    "group min-w-[75vw] snap-start scroll-mt-28 rounded-2xl overflow-hidden border border-black/5 bg-white shadow-[0_8px_24px_rgba(0,0,0,0.04)] transition-all duration-200 hover:border-[#ffa726]/40 hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffa726] focus-visible:ring-offset-2 sm:min-w-0";

  const inner = (
    <>
      {resolvedBanner ? (
        <div className="relative overflow-hidden">
          <CardMedia
            src={resolvedBanner}
            alt={cancelado ? `${titulo} (cancelado nesta semana)` : titulo}
            variant="poster"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={cancelado ? "rounded-none grayscale-[60%]" : "rounded-none"}
          />
          {cancelado ? (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 w-[160%] -translate-x-1/2 -translate-y-1/2 -rotate-[30deg] bg-[#d32f2f] py-2 text-center font-acme text-2xl tracking-[0.3em] text-white shadow-[0_4px_16px_rgba(0,0,0,0.35)] md:text-3xl"
            >
              CANCELADO
            </span>
          ) : null}
        </div>
      ) : (
        <div className="relative aspect-4/5 flex items-end bg-linear-to-br from-[#1a1a1a] via-[#202020] to-[#2a2a2a] p-5">
          <span className="font-acme text-text-accent text-xl tracking-wide leading-tight">
            {titulo}
          </span>
        </div>
      )}

      <div className="px-5 py-4">
        <p className="ui-card-eyebrow mb-2">
          {dia}{ocorrenciaData ? ` · ${ocorrenciaData.slice(8)}/${ocorrenciaData.slice(5,7)}` : null}
        </p>
        <h4 className="font-acme text-xl md:text-2xl text-[#212121] tracking-wide leading-tight mb-2">
          {titulo}
        </h4>
        {cancelado ? (
          <p className="text-sm font-bold text-[#d32f2f] leading-relaxed">
            Não haverá nesta semana
          </p>
        ) : horario ? (
          <p className="text-sm text-[#666] leading-relaxed">{horario}</p>
        ) : null}
      </div>
    </>
  );

  if (slug) {
    return (
      <Link href={cancelado ? `#aviso-${slug}` : `/programacao/${slug}`} id={anchorId} className={cardClassName}>
        {inner}
      </Link>
    );
  }

  return (
    <article id={anchorId} className={cardClassName}>
      {inner}
    </article>
  );
}

export default function Programacao({
  showHeader = true,
}: ProgramacaoProps = {}) {
  const programacaoDetalhada = [...getProgramacaoSemanalAtual(new Date(), true)].sort(
    (a, b) =>
      extrairOrdemDia(a.dia) - extrairOrdemDia(b.dia) ||
      extrairOrdemHorario(a.horario) - extrairOrdemHorario(b.horario)
  );
  const avisos = getAvisosProgramacaoSemanalAtual();

  return (
    <Section id="programacao" bg="white">
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex flex-wrap items-center gap-2 text-sm text-[#8a8a8a]"
      >
        <Link href="/" className="transition-colors hover:text-[#212121]">
          Início
        </Link>
        <span>›</span>
        <span className="text-[#212121]">Programação</span>
      </nav>

      {showHeader ? (
        <SectionTitle
          eyebrow="Vida da Igreja"
          eyebrowVariant="gold"
          title="Programação da Igreja"
          divider
          width="narrow"
        />
      ) : null}

      <QuadroSemanal />

      <div className="mb-10 md:mb-20">
        <SectionTitle
          eyebrow="Cultos e reuniões da semana"
          eyebrowVariant="gold"
          title="Programação semanal detalhada"
          titleAs="h3"
          className="mb-8"
          description="Consulte cada culto, reunião e atividade fixa da igreja com apoio visual para acompanhar a rotina semanal com clareza."
        />

        {avisos.length > 0 ? (
          <ul className="mb-6 space-y-3" aria-label="Mudanças na programação desta semana">
            {avisos.map((aviso) => (
              <li
                key={`${aviso.slug}-${aviso.data}`}
                id={`aviso-${aviso.slug}`}
                className="scroll-mt-28 rounded-2xl border border-[#ffa726]/40 bg-[#fff8ed] px-4 py-3 text-sm leading-relaxed text-[#212121] md:text-base"
              >
                <span className="font-bold">{aviso.titulo}:</span>{" "}
                {aviso.href ? (
                  <Link
                    href={aviso.href}
                    className="underline decoration-[#b96500] underline-offset-2 transition-colors hover:text-[#b96500]"
                  >
                    {aviso.texto}
                  </Link>
                ) : (
                  aviso.texto
                )}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="-mx-4 flex gap-4 overflow-x-auto snap-x snap-mandatory px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 sm:snap-none lg:grid-cols-3 xl:grid-cols-4">
          {programacaoDetalhada.map((item, index) => (
            <CardSemanal key={`${item.dia}-${item.titulo}-${index}`} {...item} />
          ))}
        </div>
      </div>

      <div className="ui-panel-accent ui-panel-pad-lg">
        <p className="text-[#ef5350] text-xs font-bold tracking-widest uppercase mb-3">
          Eventos especiais
        </p>
        <h3 className="font-acme text-2xl md:text-4xl text-[#212121] tracking-wide mb-4">
          Veja a agenda da igreja
        </h3>
        <p className="text-[#666] leading-relaxed mb-6">
          Congressos, batismos, campanhas, Santa Ceia e encontros especiais
          ficam concentrados na página de eventos, separando a rotina semanal
          da agenda especial da igreja. A Escola Bíblica Dominical acontece
          todo domingo às 09h, com classes para adultos, jovens e infantil,
          enquanto o material publicado no site acompanha hoje as classes de
          adultos e jovens.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/eventos" className="ui-btn-primary">
            Ver eventos
          </Link>
          <Link href="/ebd" className="ui-btn-secondary">
            Escola Bíblica Dominical
          </Link>
          <Link href="/contato" className="ui-btn-secondary">
            Falar com a igreja
          </Link>
        </div>
      </div>
    </Section>
  );
}
