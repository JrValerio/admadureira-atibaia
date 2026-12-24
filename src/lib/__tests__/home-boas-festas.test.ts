import { describe, expect, it } from "vitest";
import { resolveHomeBoasFestas } from "../home-boas-festas";

const janela = {
  inicio: "2026-12-24T08:00:00-03:00",
  fim: "2027-01-02T00:00:00-03:00",
};

describe("home de fim de ano", () => {
  it("mantém produção desligada sem janela e restringe a prévia ao ramo", () => {
    const agora = new Date("2026-12-25T15:00:00Z");
    const ramo = "feat/home-boas-festas-2026";
    expect(resolveHomeBoasFestas(null, agora, { vercelEnv: "production", vercelBranch: ramo })).toBeNull();
    expect(resolveHomeBoasFestas(null, agora, { vercelEnv: "preview", vercelBranch: "outro" })).toBeNull();
    expect(resolveHomeBoasFestas(null, agora, { vercelEnv: "preview", vercelBranch: ramo })).toEqual({});
  });

  it("abre no instante confirmado e fecha ao alcançar o fim, no fuso informado", () => {
    expect(resolveHomeBoasFestas(janela, new Date("2026-12-24T10:59:59.999Z"), {})).toBeNull();
    expect(resolveHomeBoasFestas(janela, new Date("2026-12-24T11:00:00Z"), {})).toEqual({});
    expect(resolveHomeBoasFestas(janela, new Date("2027-01-02T02:59:59.999Z"), {})).toEqual({});
    expect(resolveHomeBoasFestas(janela, new Date("2027-01-02T03:00:00Z"), {})).toBeNull();
  });

  it("ignora janelas invertidas ou sem fuso e só monta link para ID válido", () => {
    const agora = new Date("2026-12-25T12:00:00Z");
    expect(resolveHomeBoasFestas({ inicio: janela.fim, fim: janela.inicio }, agora, {})).toBeNull();
    expect(resolveHomeBoasFestas({ ...janela, inicio: "2026-12-24T08:00:00" }, agora, {})).toBeNull();
    expect(resolveHomeBoasFestas({ ...janela, videoYouTubeId: "https://example.test/video" }, agora, {})).toEqual({});
    expect(resolveHomeBoasFestas({ ...janela, videoYouTubeId: "aBcDeFg_12-" }, agora, {}))
      .toEqual({ videoUrl: "https://www.youtube.com/watch?v=aBcDeFg_12-" });
  });
});
