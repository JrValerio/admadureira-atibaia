type JanelaFestas = {
  /** Instante ISO 8601 com fuso explícito, início inclusivo. */
  inicio: string;
  /** Instante ISO 8601 com fuso explícito, fim exclusivo. */
  fim: string;
  /** Somente após aprovação do vídeo no canal oficial. */
  videoYouTubeId?: string;
};

type AmbienteFestas = {
  vercelEnv?: string;
  vercelBranch?: string;
};

type CampanhaFestas = { videoUrl?: string };

// Sem janela aprovada, produção permanece inalterada.
const CAMPANHA_APROVADA: JanelaFestas | null = null;
const RAMO_PREVIA = "feat/home-boas-festas-2026";
const FORMATO_INSTANTE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/;

export function resolveHomeBoasFestas(
  janela: JanelaFestas | null,
  agora: Date,
  ambiente: AmbienteFestas
): CampanhaFestas | null {
  if (ambiente.vercelEnv === "preview" && ambiente.vercelBranch === RAMO_PREVIA) {
    return {};
  }

  if (!janela || !FORMATO_INSTANTE.test(janela.inicio) || !FORMATO_INSTANTE.test(janela.fim)) {
    return null;
  }

  const inicio = Date.parse(janela.inicio);
  const fim = Date.parse(janela.fim);
  const instante = agora.getTime();
  if (!(inicio < fim && instante >= inicio && instante < fim)) {
    return null;
  }

  const id = janela.videoYouTubeId;
  return id && /^[\w-]{11}$/.test(id)
    ? { videoUrl: `https://www.youtube.com/watch?v=${id}` }
    : {};
}

export function getHomeBoasFestas() {
  return resolveHomeBoasFestas(CAMPANHA_APROVADA, new Date(), {
    vercelEnv: process.env.VERCEL_ENV,
    vercelBranch: process.env.VERCEL_GIT_COMMIT_REF,
  });
}
