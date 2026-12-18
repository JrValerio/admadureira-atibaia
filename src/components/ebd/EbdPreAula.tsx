import { getEbdPreAula } from "@/data/ebd/2026-4t/pre-aulas";

type EbdPreAulaProps = {
  classe: string;
  edicao: string;
  numero: number;
};

export default function EbdPreAula({ classe, edicao, numero }: EbdPreAulaProps) {
  const url = getEbdPreAula(classe, edicao, numero);
  if (!url) return null;

  return (
    <section
      aria-labelledby="pre-aula-cpad"
      className="mb-8 rounded-3xl border border-[#ffa726]/20 bg-[#fff8ee] p-5 md:p-6"
    >
      <p className="mb-2 text-xs font-bold uppercase tracking-widest text-text-accent">
        Material complementar · TV CPAD
      </p>
      <h2 id="pre-aula-cpad" className="mb-2 font-acme text-xl text-[#212121] md:text-2xl">
        Pré-aula em vídeo
      </h2>
      <p className="mb-4 text-sm leading-relaxed text-[#555]">
        Assista à pré-aula da lição {numero} antes de preparar seu estudo.
      </p>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="ui-btn-secondary"
      >
        Assistir à pré-aula oficial <span className="sr-only">(abre em nova aba)</span>
      </a>
    </section>
  );
}
