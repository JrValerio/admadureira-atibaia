import { describe, expect, it } from "vitest";
import { trimestresEBDPorClasse } from "@/data/ebd";
import { getLicaoReleaseWindowKey, isLicaoPubliclyAvailable } from "../ebd-utils";

describe("liberação do 4º trimestre de 2026", () => {
  for (const classe of ["adultos", "jovens"] as const) {
    const edicao = trimestresEBDPorClasse[classe].find((trimestre) => trimestre.slug === "2026-4t")!;

    it(`${classe}: as 13 lições podem ser acessadas em 08/12`, () => {
      const data = new Date("2026-12-08T12:00:00-03:00");
      expect(edicao.licoes.filter((licao) => isLicaoPubliclyAvailable(edicao, licao, data))
        .map((licao) => licao.numero)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]);
    });

    it(`${classe}: só as duas últimas têm exceção e as datas de aula ficam intactas`, () => {
      expect(edicao.licoes.filter((licao) => licao.dataLiberacaoPublica)
        .map((licao) => [licao.numero, licao.data, getLicaoReleaseWindowKey(licao)]))
        .toEqual([[12, "2026-12-20", "2026-12-04"], [13, "2026-12-27", "2026-12-04"]]);
      expect(getLicaoReleaseWindowKey({ data: "2027-01-10" })).toBe("2027-01-01");
      const ultima = edicao.licoes.find((licao) => licao.numero === 13)!;
      expect(isLicaoPubliclyAvailable(edicao, ultima, new Date("2026-12-03T23:59:59-03:00"))).toBe(false);
    });
  }
});
