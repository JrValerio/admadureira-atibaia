import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { AVISOS_DA_SEMANA, getAvisosDaSemana } from "../avisos-semana";

describe("avisos da semana", () => {
  it("aparece até o último dia (horário de São Paulo) e some depois", () => {
    // 06/12 23h30 em SP = 07/12 02h30 UTC: ainda é o último dia
    expect(getAvisosDaSemana(new Date("2026-12-07T02:30:00Z"))).not.toBeNull();
    expect(getAvisosDaSemana(new Date("2026-12-07T03:30:00Z"))).toBeNull();
  });

  it("aponta para arquivos que existem em public/", () => {
    for (const file of [AVISOS_DA_SEMANA.src, AVISOS_DA_SEMANA.poster]) {
      expect(existsSync(path.join(process.cwd(), "public", file))).toBe(true);
    }
  });
});
