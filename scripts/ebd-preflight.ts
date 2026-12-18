import { getTrimestre } from "@/lib/ebd-utils";
import { inspecionarLicaoParaLancamento } from "@/lib/ebd-preflight";

// Uso: npx tsx --tsconfig tsconfig.json scripts/ebd-preflight.ts 2027-1t 1
const [edicao, alvo, ...extras] = process.argv.slice(2);

if (!edicao || !/^\d{4}-[1-4]t$/.test(edicao) || !alvo ||
    !/^(?:[1-9]|1[0-3]|todas)$/.test(alvo) || extras.length) {
  console.error("Uso: scripts/ebd-preflight.ts <AAAA-1t..4t> <1..13|todas>");
  process.exit(2);
}

const numeros = alvo === "todas"
  ? Array.from({ length: 13 }, (_, i) => i + 1)
  : [Number(alvo)];

let encontrouBloqueio = false;
for (const classe of ["adultos", "jovens"] as const) {
  const trimestre = getTrimestre(classe, edicao);
  for (const numero of numeros) {
    const { dataAula, abreEm, publicaAgora, bloqueios } =
      inspecionarLicaoParaLancamento(trimestre, numero);

    console.log(`\n${classe}/${edicao}/licao-${numero}`);
    console.log(`  Aula: ${dataAula ?? "a confirmar"} · Janela normal: ${abreEm ?? "a confirmar"} (00h São Paulo)`);
    console.log(`  Regra do site agora: ${publicaAgora ? "elegível" : "fechada"} (não verifica o deploy)`);
    if (bloqueios.length) {
      encontrouBloqueio = true;
      for (const motivo of bloqueios) console.error(`  Pendente: ${motivo}`);
    } else {
      console.log("  Sem bloqueio técnico; revisão da fonte e checagem no site continuam necessárias.");
    }
  }
}
process.exitCode = encontrouBloqueio ? 1 : 0;
