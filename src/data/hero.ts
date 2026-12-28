import { SEMANA_VIRADA, isSemanaViradaLocal } from "@/data/semana-virada-2027";
import { getSaoPauloDate } from "@/lib/date-utils";
import type { EventoTipo } from "@/data/agenda-visuais";
import { CHA_DE_MULHERES_17_10_2026 as chaDeMulheres } from "@/data/cha-de-mulheres-17-10-2026";
import { CONFADAT_2026 as confadat } from "@/data/confadat-2026";
import { CONGRESSO_RIOS_DE_UNCAO_2026 as congressoRiosDeUncao } from "@/data/congresso-rios-de-uncao-2026";
import { CULTO_ACOES_DE_GRACAS_05_09_2026 as cultoAcoesDeGracas } from "@/data/culto-acoes-de-gracas-05-09-2026";
import { SANTA_CEIA_12_12_2026 as santaCeiaDezembro } from "@/data/santa-ceia-12-12-2026";
import { VIGILIA_29_08_2026 as vigilia } from "@/data/vigilia-29-08-2026";
import { SEDE_PROGRAMACAO_HORARIOS } from "@/data/site";
import { getProximoEventoPorTipo } from "@/lib/agenda-utils";
import {
  isFirstMondayWeek,
  isThirdSaturdayWeek,
  isWeekBeforeFirstMonday,
} from "@/lib/programacao-recorrencia";

export interface HeroEvento {
  titulo: string;
  subtitulo?: string;
  ctaLabel?: string;
  alt: string;
  imagem: string;
  imageClassName?: string;
  href: string;
  ariaLabel: string;
  countdown?: {
    targetIso: string;
    endIso: string;
    eventName: string;
  };
  /** Slides "high" sempre ficam nas primeiras posições. */
  priority?: "high" | "normal";
  /**
   * fixed   — permanece independente do dia
   * weekly  — ganha relevância na janela do seu dia da semana
   * recurring-event — aparece somente na janela mensal configurada
   * event   — promovido durante a janela de datas do evento
   */
  type?: "fixed" | "weekly" | "event" | "recurring-event";
  /** 0 = domingo … 6 = sábado */
  dayOfWeek?: number;
  /** Data de início da janela de promoção: "YYYY-MM-DD" */
  eventDate?: string;
  /** Data de fim da janela de promoção: "YYYY-MM-DD" (opcional; padrão = eventDate + 1 dia) */
  eventEndDate?: string;
  /**
   * Data a partir da qual o slide é completamente removido da rotação: "YYYY-MM-DD".
   * Após essa data, o slide não aparece nem como fallback.
   */
  archivedAfter?: string;
  /** Instante exato, com fuso, a partir do qual o slide é removido. */
  archivedAt?: string;
  /** Instante, com fuso, até o qual o slide fica fora da rotação (volta depois). */
  hiddenUntil?: string;
  recurrence?: "first-monday-previous-week" | "third-saturday-week";
  hiddenWhen?: "first-monday-week";
}

// ─── Motor de ordenação ──────────────────────────────────────────────────────

function toMidnight(dateStr: string): Date {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function isEventActive(slide: HeroEvento, today: Date): boolean {
  if (!slide.eventDate) return false;

  const start = toMidnight(slide.eventDate);
  start.setDate(start.getDate() - 1); // promove 1 dia antes

  const end = slide.eventEndDate
    ? toMidnight(slide.eventEndDate)
    : (() => {
        const d = toMidnight(slide.eventDate);
        d.setDate(d.getDate() + 2); // ecoa 2 dias depois
        return d;
      })();

  const t = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return t >= start && t <= end;
}

function isWeeklyRelevant(slide: HeroEvento, today: Date): boolean {
  if (slide.type !== "weekly" || slide.dayOfWeek === undefined) return false;

  const todayDay = today.getDay();
  const d = slide.dayOfWeek;

  // Janela: 1 dia antes, dia do culto, 1 dia depois.
  return (
    todayDay === d ||
    todayDay === (d + 1) % 7 ||
    todayDay === (d + 6) % 7
  );
}

function isRecurringEventActive(slide: HeroEvento, today: Date): boolean {
  if (slide.type !== "recurring-event") return false;

  if (slide.recurrence === "first-monday-previous-week") {
    return isWeekBeforeFirstMonday(today);
  }

  if (slide.recurrence === "third-saturday-week") {
    return isThirdSaturdayWeek(today);
  }

  return false;
}

function isHiddenByCalendar(slide: HeroEvento, today: Date): boolean {
  if (slide.hiddenUntil && today.getTime() < Date.parse(slide.hiddenUntil)) {
    return true;
  }

  if (slide.hiddenWhen === "first-monday-week" && isFirstMondayWeek(today)) {
    return true;
  }

  return slide.type === "recurring-event" && !isRecurringEventActive(slide, today);
}

function isArchived(slide: HeroEvento, today: Date): boolean {
  if (slide.archivedAt) {
    return today.getTime() >= Date.parse(slide.archivedAt);
  }

  if (!slide.archivedAfter) return false;
  const t = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return t > toMidnight(slide.archivedAfter);
}

function orderSlides(slides: HeroEvento[]): HeroEvento[] {
  const today = new Date();

  const high: HeroEvento[] = [];
  const events: HeroEvento[] = [];
  const weekly: HeroEvento[] = [];
  const rest: HeroEvento[] = [];

  for (const slide of slides) {
    if (slide.priority === "high") {
      high.push(slide);
    } else if (isEventActive(slide, today) || isRecurringEventActive(slide, today)) {
      events.push(slide);
    } else if (isWeeklyRelevant(slide, today)) {
      weekly.push(slide);
    } else {
      rest.push(slide);
    }
  }

  return [...high, ...events, ...weekly, ...rest];
}

// ─── Helpers de href ─────────────────────────────────────────────────────────

function getEventoHref(
  tipos: ReadonlyArray<EventoTipo>,
  fallbackHref: string
) {
  const evento = getProximoEventoPorTipo(tipos);

  return evento ? `/eventos/${evento.slug}` : fallbackHref;
}

// ─── Catálogo de slides ──────────────────────────────────────────────────────

// Banners da home ficam em /public/banners para não misturar
// com as artes dos cards da programação.
export function getHeroEventos(): HeroEvento[] {
  if (isSemanaViradaLocal(getSaoPauloDate())) {
    return [...SEMANA_VIRADA].sort((a,b) => Number(b.baseSlug === "quinta-da-vitoria") - Number(a.baseSlug === "quinta-da-vitoria")).map(c => ({
      titulo: c.titulo,
      subtitulo: `${c.dia}, ${c.data.slice(8)}/${c.data.slice(5,7)}, às ${c.horario}. Igreja Sede.`,
      alt: `${c.titulo} — ${c.data.slice(8)}/${c.data.slice(5,7)}, às ${c.horario}`,
      imagem: c.hero,
      imageClassName: "object-contain object-center",
      href: `/programacao/${c.publicSlug}`,
      ariaLabel: `Abrir detalhes: ${c.titulo}`,
    }));
  }
  const hrefSantaCeia = getEventoHref(["santa-ceia"], "/programacao");
  const hrefCongressoCirculoOracao = getEventoHref(
    ["congresso-circulo-de-oracao"],
    "/eventos"
  );

  const today = new Date();
  const slides: HeroEvento[] = [
    // Primeiro da rotação até o evento: os slides "high" mantêm a ordem desta lista.
    {
      titulo: santaCeiaDezembro.titulo,
      subtitulo:
        "Sábado, 12 de dezembro, às 19h, na Igreja Sede. Pregador: Pr. Ângelo Galvão. Com transmissão ao vivo.",
      alt: "Arte da última Santa Ceia de 2026 — sábado, 12 de dezembro, às 19h, com o Pr. Ângelo Galvão",
      imagem: santaCeiaDezembro.artes.hero,
      href: santaCeiaDezembro.path,
      ariaLabel: "Abrir página da última Santa Ceia de 2026",
      countdown: {
        targetIso: santaCeiaDezembro.inicioIso,
        endIso: santaCeiaDezembro.fimIso,
        eventName: santaCeiaDezembro.titulo,
      },
      priority: "high",
      type: "event",
      eventDate: "2026-12-12",
      hiddenUntil: "2026-12-01T00:00:00-03:00",
      archivedAt: santaCeiaDezembro.fimIso,
    },
    {
      titulo: chaDeMulheres.titulo,
      subtitulo: `${chaDeMulheres.diaSemana}, 17 de outubro, às ${chaDeMulheres.horario}, na ${chaDeMulheres.local}. Ministração da Missionária Franciane Roberta e palestra da Dra. Jaqueline.`,
      alt: "Banner do Chá de Mulheres — sábado, 17 de outubro, às 19h",
      imagem: chaDeMulheres.artes.hero,
      href: chaDeMulheres.path,
      ariaLabel: "Abrir página do Chá de Mulheres de 17 de outubro",
      countdown: {
        targetIso: chaDeMulheres.inicioIso,
        endIso: chaDeMulheres.fimIso,
        eventName: chaDeMulheres.titulo,
      },
      priority: "high",
      type: "event",
      eventDate: "2026-10-17",
      archivedAt: chaDeMulheres.fimIso,
    },
    {
      titulo: "Congresso UMADAT 2026",
      subtitulo:
        "23 e 24 de outubro, na Igreja Sede — sexta às 19h30 e sábado às 19h. Preletores: Pr. Israel Felippe e Pr. Elson de Assis.",
      alt: "Arte oficial do Congresso UMADAT 2026 — 23 e 24 de outubro",
      imagem: "/banners/banner-congresso-umadat-2026.png",
      href: "/eventos/congresso-geral-umadat-jovem-23-10-2026",
      ariaLabel: "Abrir página do Congresso UMADAT 2026",
      countdown: {
        targetIso: "2026-10-23T19:30:00-03:00",
        endIso: "2026-10-24T21:30:00-03:00",
        eventName: "Congresso UMADAT 2026",
      },
      priority: "high",
      type: "event",
      eventDate: "2026-10-23",
      eventEndDate: "2026-10-24",
      archivedAfter: "2026-10-24",
    },
    // Logo depois do UMADAT: assume a primeira posição e a contagem quando o
    // congresso da mocidade sai da rotação. Sem CTA sobre a arte; no celular,
    // onde o carrossel corta as laterais da faixa, o card traz tema e datas.
    {
      titulo: confadat.titulo,
      subtitulo: `${confadat.tema} — 27 e 28 de novembro, às ${confadat.horario}, na Igreja Sede. Sexta, Missionária Erinete Teodoro e a cantora Anne Reis; sábado, Missionária e cantora Adriane Medeiros.`,
      alt: `Banner do ${confadat.titulo} — ${confadat.tema} — 27 e 28 de novembro, sexta e sábado, às ${confadat.horario}`,
      imagem: confadat.artes.banner,
      href: confadat.path,
      ariaLabel: "Abrir página do CONFADAT 2026",
      countdown: {
        targetIso: confadat.inicioIso,
        endIso: confadat.fimIso,
        eventName: confadat.titulo,
      },
      priority: "high",
      type: "event",
      eventDate: "2026-11-27",
      eventEndDate: "2026-11-28",
      archivedAt: confadat.fimIso,
    },
    {
      titulo: "Dízimos e Ofertas",
      subtitulo:
        "Página oficial de contribuição da AD Madureira Atibaia, com PIX, dados bancários e orientação segura para quem deseja cooperar com a obra.",
      ctaLabel: "Ver formas de contribuir",
      alt: "Banner de Dízimos e Ofertas da AD Madureira Atibaia",
      imagem: "/banners/banner-dizimos-e-ofertas.webp",
      href: "/oferta",
      ariaLabel: "Abrir página de dízimos e ofertas",
      priority: "normal",
      type: "fixed",
    },
    {
      titulo: "Escola Bíblica Dominical",
      subtitulo: `Todo domingo às ${SEDE_PROGRAMACAO_HORARIOS.ebdDomingo}. 4º trimestre: O Deus da Aliança (Adultos) e Regozijai-vos no Senhor (Jovens).`,
      alt: "Banner da Escola Bíblica Dominical da AD Madureira Atibaia",
      imagem: "/banners/banner-ebd-4t.png",
      archivedAfter: "2026-12-27",
      href: "/ebd",
      ariaLabel: "Abrir página da Escola Bíblica Dominical",
      priority: "high",
      type: "fixed",
    },
    {
      titulo: "Culto de Ensino",
      subtitulo: `Toda terça-feira às ${SEDE_PROGRAMACAO_HORARIOS.cultoEnsino}.`,
      alt: "Banner do Culto de Ensino com o Pr. Zacarias B. Félix — todas as terças-feiras às 19h30",
      imagem: "/banners/cultos/culto-de-ensino.webp",
      href: "/programacao/culto-de-ensino",
      ariaLabel: "Abrir página do Culto de Ensino",
      type: "weekly",
      dayOfWeek: 2, // terça-feira
    },
    {
      titulo: "Campanha de Jejum e Oração",
      alt: "Banner da Campanha de Jejum e Oração da AD Madureira Atibaia",
      imagem: "/banners/banner-campanha-jejum-e-oracao.png",
      href: "/programacao/quinta-da-vitoria",
      ariaLabel: "Abrir página da Campanha de Jejum e Oração",
      type: "event",
      eventDate: "2026-04-02",
      archivedAfter: "2026-04-02",
    },
    {
      titulo: "Batismo",
      subtitulo: "Domingo, 13 de dezembro, às 9h, na Igreja Sede. Com transmissão ao vivo.",
      alt: "Banner do Batismo — domingo, 13 de dezembro, às 9h",
      imagem: "/programacao/eventos/batismo-13-12-2026/hero.webp",
      href: "/eventos/batismo-13-12-2026",
      ariaLabel: "Abrir página do Batismo de 13 de dezembro",
      type: "event",
      // Em destaque a semana toda; sai da home depois do domingo.
      eventDate: "2026-12-07",
      eventEndDate: "2026-12-13",
      archivedAfter: "2026-12-13",
    },
    {
      titulo: "Congresso da Mocidade — Rios de Unção",
      alt: "Arte oficial do Congresso da Mocidade Rios de Unção 2026",
      imagem: congressoRiosDeUncao.banner,
      imageClassName: "object-cover object-center",
      href: congressoRiosDeUncao.path,
      ariaLabel: "Abrir página do Congresso da Mocidade Rios de Unção 2026",
      priority: "high",
      type: "event",
      eventDate: "2026-07-17",
      eventEndDate: "2026-07-18",
      archivedAfter: "2026-07-18",
    },
    {
      titulo: "Reunião de Ministério",
      subtitulo:
        "Toda primeira segunda-feira do mês, às 19h.",
      alt: "Banner da Reunião de Ministério da AD Madureira Atibaia",
      imagem: "/banners/banner-reuniao-de-ministerio.png",
      href: "/programacao",
      ariaLabel: "Abrir página da Reunião de Ministério",
      type: "recurring-event",
      recurrence: "first-monday-previous-week",
    },
    {
      titulo: "Reunião de Obreiros",
      alt: "Banner da Reunião de Obreiros da AD Madureira Atibaia",
      imagem: "/banners/banner-reuniao-de-obreiros.png",
      href: "/programacao",
      ariaLabel: "Abrir página da Reunião de Obreiros",
      type: "recurring-event",
      recurrence: "third-saturday-week",
    },
    {
      titulo: "Círculo de Oração",
      subtitulo: `Toda quarta-feira às ${SEDE_PROGRAMACAO_HORARIOS.circuloOracao}.`,
      alt: "Banner do Círculo de Oração com a Diaconisa Jovelina Silva e a Pra. Anna Alzira — todas as quartas-feiras às 15h",
      imagem: "/banners/cultos/circulo-de-oracao.webp",
      href: "/programacao/circulo-de-oracao",
      ariaLabel: "Abrir página do Círculo de Oração",
      type: "weekly",
      dayOfWeek: 3, // quarta-feira
    },
    {
      titulo: "Culto da Vitória",
      subtitulo: `Toda quinta-feira às ${SEDE_PROGRAMACAO_HORARIOS.quintaVitoria}.`,
      alt: "Banner do Culto da Vitória com o Pr. Zacarias B. Félix — todas as quintas-feiras às 19h30",
      imagem: "/banners/cultos/culto-da-vitoria.webp",
      href: "/programacao/quinta-da-vitoria",
      ariaLabel: "Abrir página do Culto da Vitória",
      type: "weekly",
      dayOfWeek: 4, // quinta-feira
    },
    {
      titulo: "Culto da Família",
      subtitulo: `Todo domingo às ${SEDE_PROGRAMACAO_HORARIOS.cultoFamiliaDomingo}.`,
      alt: "Banner do Culto da Família com o Pr. Zacarias B. Félix e a Pra. Anna Alzira Félix — todos os domingos às 18h30",
      imagem: "/banners/cultos/culto-da-familia.webp",
      href: "/programacao/culto-da-familia",
      ariaLabel: "Abrir página do Culto da Família",
      type: "weekly",
      dayOfWeek: 0, // domingo
    },
    {
      titulo: "Campanha Mulheres em Ação",
      alt: "Banner da Campanha Mulheres em Ação da AD Madureira Atibaia",
      imagem: "/banners/banner-campanha-mulher-em-acao.png",
      href: "/programacao/quinta-da-vitoria",
      ariaLabel: "Abrir página do Culto da Vitória — Campanha Mulheres em Ação",
      type: "event",
      eventDate: "2026-04-23",
      eventEndDate: "2026-05-07",
      archivedAfter: "2026-05-07",
    },
    {
      titulo: "Congresso do Círculo de Oração",
      alt: "Banner do Congresso do Círculo de Oração Baluarte da Fé da AD Madureira Atibaia",
      imagem: "/banners/banner-congresso-circulo-de-oracao.png",
      href: hrefCongressoCirculoOracao,
      ariaLabel: "Abrir página do Congresso do Círculo de Oração",
      priority: "high",
      type: "event",
      eventDate: "2026-05-29",
      eventEndDate: "2026-05-30",
      archivedAfter: "2026-05-30",
    },
    {
      titulo: "Dia do Pastor",
      alt: "Banner do Dia do Pastor — Pr. Zacarias B. Félix e Pra. Anna Alzira",
      imagem: "/banners/dia-do-pastor.png",
      href: "/eventos/dia-do-pastor-14-06-2026",
      ariaLabel: "Abrir página do Dia do Pastor",
      priority: "high",
      type: "event",
      eventDate: "2026-06-14",
      eventEndDate: "2026-06-30",
      archivedAfter: "2026-06-30",
    },
    {
      titulo: "Entrevista — Pr. Zacarias B. Félix",
      alt: "Banner da Entrevista com o Pr. Zacarias B. Félix",
      imagem: "/banners/entrevista.png",
      href: "/eventos/entrevista-pastor-zacarias-felix-2026",
      ariaLabel: "Assistir à entrevista com o Pastor Zacarias",
      priority: "high",
      type: "event",
      eventDate: "2026-06-14",
      eventEndDate: "2026-06-30",
      archivedAfter: "2026-06-30",
    },
    {
      titulo: "Vigília",
      subtitulo:
        "Uma noite de oração, louvor e Palavra com o Pr. Wanderley Abrahão e participação de Noemi Nonato, Nando Menezes, Cynthia Peres e Gildo Borges.",
      ctaLabel: "Ver detalhes da Vigília",
      alt: "Banner da Vigília 29 de agosto — AD Madureira Atibaia",
      imagem: "/banners/banner-vigilia.png",
      href: "/eventos/vigilia-29-08-2026",
      ariaLabel: "Abrir página da Vigília 29 de agosto",
      countdown: {
        targetIso: vigilia.inicioIso,
        endIso: vigilia.fimIso,
        eventName: vigilia.titulo,
      },
      priority: "high",
      type: "event",
      eventDate: "2026-08-29",
      archivedAt: vigilia.fimIso,
    },
    {
      titulo: cultoAcoesDeGracas.titulo,
      subtitulo: cultoAcoesDeGracas.subtitulo,
      ctaLabel: "Ver detalhes do culto",
      alt: "Banner do Culto de Ações de Graças em celebração à vida do Pr. Zacarias B. Félix",
      imagem: cultoAcoesDeGracas.banner,
      href: cultoAcoesDeGracas.path,
      ariaLabel: "Abrir página do Culto de Ações de Graças de 5 de setembro",
      countdown: {
        targetIso: cultoAcoesDeGracas.inicioIso,
        endIso: cultoAcoesDeGracas.fimIso,
        eventName: cultoAcoesDeGracas.titulo,
      },
      priority: "high",
      type: "event",
      eventDate: "2026-09-05",
      archivedAt: cultoAcoesDeGracas.fimIso,
    },
    {
      titulo: "Campanha Apocalipse 21:5",
      subtitulo: `Quinta, 01/10, às ${SEDE_PROGRAMACAO_HORARIOS.quintaVitoria} — noite das irmãs, com todo o Campo de Atibaia.`,
      alt: "Banner da Campanha Apocalipse 21:5 da AD Madureira Atibaia",
      imagem: "/banners/banner-campanha-apocalipse-21-5.png",
      href: "/programacao/quinta-da-vitoria",
      ariaLabel: "Abrir página do Culto da Vitória — Campanha Apocalipse 21:5",
      type: "event",
      eventDate: "2026-09-17",
      eventEndDate: "2026-10-01",
      archivedAfter: "2026-10-01",
    },
    {
      titulo: "Culto de Santa Ceia",
      subtitulo:
        "Todo segundo sábado do mês, às 19h.",
      alt: "Banner da Santa Ceia do Senhor com os pastores presidentes Pr. Zacarias B. Félix e Pra. Anna Alzira Félix — todo 2º sábado do mês às 19h",
      imagem: "/banners/cultos/santa-ceia.webp",
      href: hrefSantaCeia,
      ariaLabel: "Abrir página da Santa Ceia",
      type: "event",
      // Sai da rotação enquanto o slide da Ceia de 12/12 estiver no ar.
      hiddenUntil: santaCeiaDezembro.fimIso,
      // eventDate definido pelo operador quando a data for confirmada:
      // eventDate: "YYYY-MM-DD",
    },
    // Curso de Teologia suspenso — slide removido da rotação em 29/08/2026.
    // A página institucional (/programacao/curso-de-teologia) segue no ar,
    // atualizada para refletir a suspensão.
  ];

  return orderSlides(
    slides.filter(
      (slide) => !isArchived(slide, today) && !isHiddenByCalendar(slide, today)
    )
  );
}
