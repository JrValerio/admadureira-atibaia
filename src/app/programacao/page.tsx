import Image from "next/image";
import { AGENDA_VIRADA_POSTER, isSemanaViradaLocal } from "@/data/semana-virada-2027";
import { getSaoPauloDate } from "@/lib/date-utils";
import { jsonLd } from "@/lib/json-ld";
import Link from "next/link";
import HeroPage from "@/components/HeroPage";
import { getAvisosDaSemana } from "@/data/avisos-semana";
import { igrejaHeroMedia } from "@/data/igreja-media";
import Programacao from "@/sections/Programacao";
import {
  buildPageMetadata,
  resolveSiteUrl,
  SITE_NAME,
} from "@/lib/site";

export const revalidate = 3600;

export const metadata = buildPageMetadata({
  title: "Programação da Igreja | AD Madureira Atibaia",
  description:
    "Veja a programação semanal da AD Madureira Atibaia com cultos, reuniões e atividades fixas da igreja ao longo da semana.",
  path: "/programacao",
});

export default function ProgramacaoPage() {
  const canonicalUrl = resolveSiteUrl("/programacao");
  const avisos = getAvisosDaSemana();
  const semanaVirada = isSemanaViradaLocal(getSaoPauloDate());
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${canonicalUrl}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Início",
        item: resolveSiteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Programação",
        item: canonicalUrl,
      },
    ],
  };
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Programação da Igreja",
    description:
      "Veja os cultos, reuniões e atividades fixas da AD Madureira Atibaia ao longo da semana.",
    url: canonicalUrl,
    inLanguage: "pt-BR",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: resolveSiteUrl("/"),
    },
    breadcrumb: {
      "@id": `${canonicalUrl}#breadcrumb`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(pageSchema) }}
      />

      <main className="bg-[#f5f5f5] min-h-screen">
        <HeroPage
          variant="full"
          label="Vida da Igreja"
          title="Programação da Igreja"
          description="Veja os cultos, reuniões e atividades fixas da AD Madureira Atibaia ao longo da semana."
          image={igrejaHeroMedia.programacao}
          imageAlt="Culto da AD Madureira Atibaia"
          aside={
            semanaVirada ? (
              <Image src={AGENDA_VIRADA_POSTER} alt="Agenda semanal de 28 de dezembro de 2026 a 3 de janeiro de 2027" width={1080} height={1350} unoptimized className="mx-auto max-h-[30rem] w-auto object-contain rounded-2xl" />
            ) : avisos ? (
              <figure className="overflow-hidden rounded-2xl border border-white/15 bg-black shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
                <video
                  controls
                  playsInline
                  preload="none"
                  poster={avisos.poster}
                  className="aspect-video w-full"
                  aria-label={avisos.titulo}
                >
                  <source src={avisos.src} type="video/mp4" />
                </video>
                <figcaption className="px-4 py-3 text-sm text-white/80">
                  {avisos.titulo}
                </figcaption>
              </figure>
            ) : null
          }
        />
        <section className="border-b border-black/5 bg-white/90">
          <div className="ui-page-container py-5 md:py-6">
            <div className="ui-panel ui-panel-pad-sm">
              <p className="ui-section-eyebrow ui-section-eyebrow--gold">
                Próximo passo
              </p>
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <h2 className="font-acme text-xl tracking-wide text-[#212121] md:text-2xl">
                    Organize sua semana e veja como participar
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#5f5f5f] md:text-base">
                    Depois de conferir a rotina semanal da igreja, veja também os
                    eventos especiais, a Escola Bíblica Dominical e como chegar
                    à sede em Atibaia.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link href="/eventos" className="ui-btn-primary">
                    Ver eventos especiais
                  </Link>
                  <Link href="/ebd" className="ui-btn-secondary">
                    Escola Bíblica Dominical
                  </Link>
                  <Link href="/contato" className="ui-btn-secondary">
                    Como chegar
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <Programacao showHeader={false} />
      </main>
    </>
  );
}
