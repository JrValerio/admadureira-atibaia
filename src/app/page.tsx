import Hero from "@/sections/Hero";
import HomeBoasFestas from "@/sections/HomeBoasFestas";
import { getHomeBoasFestas } from "@/lib/home-boas-festas";
import HeroEventos from "@/components/HeroEventos";
import { getHeroEventos } from "@/data/hero";
import { getYouTubeFeed } from "@/lib/youtube";
import Cultos from "@/sections/Cultos";
import HomeEBD from "@/sections/HomeEBD";
import DailySpiritual from "@/sections/DailySpiritual";
import Destaques from "@/sections/Destaques";
import QuemSomos from "@/sections/QuemSomos";

// Next.js requires route segment config exports to stay statically analyzable.
export const revalidate = 60;

export default async function Home() {
  const heroEventos = getHeroEventos();
  const { liveNow } = await getYouTubeFeed();
  const campanha = getHomeBoasFestas();
  const liveEmDestaque = Boolean(liveNow?.isLive);

  return (
    <main className="pt-0">
      {!campanha || liveEmDestaque ? <Hero liveNow={liveNow} /> : null}
      {campanha ? (
        <HomeBoasFestas videoUrl={campanha.videoUrl} secondary={liveEmDestaque} />
      ) : null}
      <HeroEventos eventos={heroEventos} />
      <Cultos />
      <Destaques liveNow={!!liveNow} />
      <HomeEBD teaser />
      <QuemSomos />
      <DailySpiritual />
    </main>
  );
}
