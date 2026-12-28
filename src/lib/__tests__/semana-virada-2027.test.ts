import { describe, expect, it, vi } from "vitest";
import { getHeroEventos } from "@/data/hero";
import { getCultoBySlug, getHojeNaIgreja, getNextCultoSemanal } from "../agenda-utils";
import { getAvisosProgramacaoSemanalAtual, getProgramacaoSemanalAtual } from "../programacao-semanal";

const meioDia = (dia: string) => new Date(`${dia}T15:00:00Z`);
describe("agenda especial 28/12/2026 a 03/01/2027", () => {
  const esperados = [["culto-de-ensino","19h30"],["culto-da-virada-2027","22h00"],["escola-biblica-dominical","09h00"],["culto-da-familia","18h30"]];
  it("publica somente quatro ocorrências, inclusive quando se pedem itens suspensos", () => {
    for (const dia of ["2026-12-28","2026-12-31","2027-01-03"]) {
      for (const suspensos of [false,true]) {
        expect(getProgramacaoSemanalAtual(meioDia(dia),suspensos).map(i=>[i.slug,i.horario])).toEqual(esperados);
      }
    }
    expect(getAvisosProgramacaoSemanalAtual(meioDia("2026-12-31"))).toHaveLength(1);
    expect(getCultoBySlug("culto-da-virada-2027",meioDia("2026-12-31"))).toMatchObject({titulo:"Culto da Virada 2027",horario:"22h00",ocorrenciaData:"2026-12-31"});
    expect(getCultoBySlug("quinta-da-vitoria",meioDia("2026-12-31"))?.cancelado).toBe(true);
  });
  it("filtra Hoje na Igreja e próximo compromisso", () => {
    const titulos=(dia:string)=>getHojeNaIgreja(meioDia(dia)).atividades.map(i=>i.titulo);
    expect(titulos("2026-12-29")).toEqual(["Culto de Ensino"]);
    expect(titulos("2026-12-30")).toEqual([]);
    expect(titulos("2026-12-31")).toEqual(["Culto da Virada 2027"]);
    expect(titulos("2027-01-01")).toEqual([]);
    expect(titulos("2027-01-03")).toEqual(["Escola Bíblica Dominical (EBD)","Culto da Família"]);
    expect(getNextCultoSemanal(meioDia("2026-12-30"))?.evento).toMatchObject({titulo:"Culto da Virada 2027",horario:"22h00"});
  });
  it("restringe a semana ao fuso de São Paulo e restaura rotina", () => {
    expect(getProgramacaoSemanalAtual(new Date("2026-12-28T02:59:59Z")).length).toBeGreaterThan(4);
    expect(getProgramacaoSemanalAtual(new Date("2026-12-28T03:00:00Z")).length).toBe(4);
    expect(getProgramacaoSemanalAtual(new Date("2027-01-04T02:59:59Z")).length).toBe(4);
    expect(getProgramacaoSemanalAtual(new Date("2027-01-04T03:00:00Z")).length).toBeGreaterThan(4);
    expect(getCultoBySlug("quinta-da-vitoria",meioDia("2027-01-07"))).toMatchObject({titulo:"Culto da Vitória",horario:"19h30"});
    expect(getCultoBySlug("culto-da-virada-2027",meioDia("2027-01-07"))).toBeUndefined();
  });
  it("usa hero das quatro atividades sem repetir Virada depois", () => {
    vi.useFakeTimers();
    try {
      vi.setSystemTime(meioDia("2026-12-31"));
      expect(getHeroEventos().map(s=>s.titulo).sort()).toEqual(["Culto de Ensino","Culto da Virada 2027","Escola Bíblica Dominical (EBD)","Culto da Família"].sort());
      vi.setSystemTime(meioDia("2027-01-04"));
      expect(getHeroEventos().map(s=>s.titulo)).not.toContain("Culto da Virada 2027");
    } finally { vi.useRealTimers(); }
  });
  it("mantém EBD presencial e apenas três links de transmissão únicos", () => {
    const itens = getProgramacaoSemanalAtual(meioDia("2026-12-28"));
    const links=itens.map(i=>i.recursos?.find(r=>r.label==="Assista à transmissão no YouTube")?.href);
    expect(links[2]).toBeUndefined();
    const transmissao = links.filter(Boolean);
    expect(transmissao.every(l=>l?.startsWith("https://www.youtube.com/live/"))).toBe(true);
    expect(new Set(transmissao).size).toBe(3);
  });
});
