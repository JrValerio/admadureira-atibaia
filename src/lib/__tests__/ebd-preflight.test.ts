import { describe, expect, it, vi } from "vitest";
import { trimestresEBDPorClasse } from "@/data/ebd";
import type { LicaoEBD, TrimestreEBD } from "@/data/ebd";
import { inspecionarLicaoParaLancamento } from "../ebd-preflight";
import { getEbdPrintStaticParams, getPublishedEbdPrintLesson } from "../ebd-print";
import { getTrimestresEbdPublicos } from "../ebd-utils";

describe("Pré-voo para virada de trimestre da EBD", () => {
  it("explica a edição ausente sem exigir um rascunho público", () => {
    const estado = inspecionarLicaoParaLancamento(null, 1);
    expect(estado.publicaAgora).toBe(false);
    expect(estado.abreEm).toBeNull();
    expect(estado.bloqueios).toHaveLength(1);
  });

  // Reutiliza o formato de uma lição aprovada em memória; datas de janeiro
  // são cenários de calendário, não a confirmação da próxima revista.
  for (const classe of ["adultos", "jovens"] as const) {
    const anterior = trimestresEBDPorClasse[classe].find(({ slug }) => slug === "2026-4t")!;
    const base = anterior.licoes.find(({ numero }) => numero === 1)!;

    function preparar(data: string): TrimestreEBD {
      const comum = { ...base, data };
      const licao: LicaoEBD = base.publico === "adultos" && base.subsidioAdultos
        ? { ...comum, publico: "adultos", subsidioJovens: undefined, subsidioAdultos: { ...base.subsidioAdultos, cabecalho: { ...base.subsidioAdultos.cabecalho, data } } }
        : base.publico === "jovens" && base.subsidioJovens
          ? { ...comum, publico: "jovens", subsidioAdultos: undefined, subsidioJovens: { ...base.subsidioJovens, cabecalho: { ...base.subsidioJovens.cabecalho, data } } }
          : base;
      return { ...anterior, slug: "2027-1t", ano: 2027, trimestre: 1, statusEditorial: "partial", licoes: [licao] };
    }

    it.each([
      ["2027-01-03", "2026-12-25"],
      ["2027-01-10", "2027-01-01"],
    ])(`${classe}: aula %s abre na sexta %s, à meia-noite em São Paulo`, (data, sexta) => {
      const trimestre = preparar(data);
      const antes = inspecionarLicaoParaLancamento(trimestre, 1, new Date(`${sexta}T02:59:59Z`));
      const depois = inspecionarLicaoParaLancamento(trimestre, 1, new Date(`${sexta}T03:00:00Z`));
      expect(antes).toMatchObject({ abreEm: sexta, dataAula: data, publicaAgora: false, bloqueios: [] });
      expect(depois).toMatchObject({ abreEm: sexta, dataAula: data, publicaAgora: true, bloqueios: [] });
    });

    it(`${classe}: a edição só entra no catálogo e na rota de PDF após a janela`, () => {
      const dados = trimestresEBDPorClasse[classe];
      const trimestre = preparar("2027-01-03");
      const pattern = { classe, edicao: trimestre.slug, licao: "licao-1" };
      dados.push(trimestre);
      vi.useFakeTimers();
      try {
        vi.setSystemTime(new Date("2026-12-25T02:59:59Z"));
        expect(getTrimestresEbdPublicos(classe)).not.toContain(trimestre);
        expect(getEbdPrintStaticParams()).not.toContainEqual(pattern);
        expect(getPublishedEbdPrintLesson(classe, trimestre.slug, "licao-1")).toBeNull();
        vi.setSystemTime(new Date("2026-12-25T03:00:00Z"));
        expect(getTrimestresEbdPublicos(classe)).toContain(trimestre);
        expect(getEbdPrintStaticParams()).toContainEqual(pattern);
        expect(getPublishedEbdPrintLesson(classe, trimestre.slug, "licao-1")?.licao.data).toBe("2027-01-03");
      } finally {
        vi.useRealTimers();
        dados.pop();
      }
    });

    it(`${classe}: detecta os rascunhos e conteúdo incompleto mesmo depois da janela`, () => {
      const trimestre = preparar("2027-01-03");
      const agora = new Date("2026-12-25T12:00:00-03:00");
      const rascunho = inspecionarLicaoParaLancamento({
        ...trimestre, statusEditorial: "draft",
        licoes: [{ ...trimestre.licoes[0], statusEditorial: "draft", titulo: "" }],
      }, 1, agora);
      expect(rascunho.publicaAgora).toBe(false);
      expect(rascunho.bloqueios).toEqual(expect.arrayContaining([
        expect.stringContaining("trimestre precisa"),
        expect.stringContaining("lição precisa"),
        "Título da lição",
      ]));
    });

    it(`${classe}: não copia exceção do trimestre anterior nem aceita data inexistente`, () => {
      const trimestre = preparar("2027-01-03");
      const excecao = inspecionarLicaoParaLancamento({
        ...trimestre,
        licoes: [{ ...trimestre.licoes[0], dataLiberacaoPublica: "2026-12-13" }],
      }, 1);
      expect(excecao.abreEm).toBe("2026-12-25");
      expect(excecao.bloqueios.some((motivo) => motivo.includes("exceção"))).toBe(true);
      const invalida = inspecionarLicaoParaLancamento(preparar("2027-02-30"), 1);
      expect(invalida.abreEm).toBeNull();
      expect(invalida.publicaAgora).toBe(false);
    });
  }
});
