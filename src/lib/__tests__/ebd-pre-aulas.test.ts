import { describe, expect, it } from "vitest";
import { getEbdPreAula } from "../../data/ebd/2026-4t/pre-aulas";

describe("pré-aulas oficiais do 4º trimestre de 2026", () => {
  it("disponibiliza um link único por classe e lição confirmada", () => {
    const urls = ["adultos", "jovens"].flatMap((classe) =>
      Array.from({ length: 13 }, (_, i) => getEbdPreAula(classe, "2026-4t", i + 1))
    );
    expect(new Set(urls).size).toBe(26);
    for (const url of urls) expect(url).toMatch(/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  });

  it("não cruza turmas nem numeração", () => {
    expect(getEbdPreAula("adultos", "2026-4t", 12)).toContain("NqMLLTZzHSo");
    expect(getEbdPreAula("jovens", "2026-4t", 12)).toContain("Q7eeHg5l3NQ");
    expect(getEbdPreAula("adultos", "2026-4t", 13)).toBe("https://www.youtube.com/watch?v=cCbu4XyNiNU");
    expect(getEbdPreAula("jovens", "2026-4t", 13)).toBe("https://www.youtube.com/watch?v=pheUAbHA0mc");
  });

  it("omite links sem confirmação ou fora do recorte", () => {
    expect(getEbdPreAula("adultos", "2026-4t", 14)).toBeNull();
    expect(getEbdPreAula("jovens", "2026-4t", 14)).toBeNull();
    expect(getEbdPreAula("jovens", "2026-3t", 1)).toBeNull();
    expect(getEbdPreAula("infantil", "2026-4t", 1)).toBeNull();
    expect(getEbdPreAula("adultos", "2026-4t", 0)).toBeNull();
  });
});
