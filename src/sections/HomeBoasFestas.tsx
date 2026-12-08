import Image from "next/image";
import Link from "next/link";
import styles from "./HomeBoasFestas.module.css";

type HomeBoasFestasProps = {
  videoUrl?: string;
  /** Com uma live, a transmissão fica na primeira dobra. */
  secondary: boolean;
};

export default function HomeBoasFestas({ videoUrl, secondary }: HomeBoasFestasProps) {
  const Heading = secondary ? "h2" : "h1";

  return (
    <section
      id={secondary ? "boas-festas" : "inicio"}
      className={styles.hero}
      aria-labelledby="titulo-boas-festas"
      data-testid="home-boas-festas"
    >
      <div className={styles.inner}>
        <div className={styles.copy}>
          <div className={styles.brand}>
            <Image
              src="/logo-transparent.png"
              alt=""
              width={56}
              height={56}
              sizes="56px"
              className={styles.logo}
            />
            <p>Assembleia de Deus<span>Ministério Madureira · Campo de Atibaia</span></p>
          </div>
          <p className={styles.kicker}>Natal e Ano Novo</p>
          <Heading id="titulo-boas-festas" className={`font-script ${styles.title}`}>
            Boas festas!
          </Heading>
          <p className={styles.message}>
            Que a paz de Cristo renove a sua esperança neste Natal e acompanhe sua família
            no novo ano.
          </p>
          {videoUrl ? (
            <a className={styles.video} href={videoUrl} target="_blank" rel="noopener noreferrer">
              Assistir à mensagem dos pastores <span>(YouTube)</span>
            </a>
          ) : null}
          <nav className={styles.actions} aria-label="Atalhos da igreja">
            <Link href="/programacao" className={styles.primary}>Ver programação</Link>
            <Link href="/contato" className={styles.secondary}>Como chegar</Link>
          </nav>
        </div>
        <svg
          className={styles.ornament}
          viewBox="0 0 432 432"
          aria-hidden="true"
          focusable="false"
          fill="none"
        >
          <defs>
            <radialGradient id="festas-luz">
              <stop stopColor="#ffcb70" stopOpacity=".34" />
              <stop offset="1" stopColor="#d6832b" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="festas-ouro" x1="80" y1="30" x2="352" y2="396" gradientUnits="userSpaceOnUse">
              <stop stopColor="#fff0bf" />
              <stop offset=".53" stopColor="#eeb765" />
              <stop offset="1" stopColor="#bf7240" />
            </linearGradient>
          </defs>
          <circle cx="216" cy="216" r="204" fill="url(#festas-luz)" />
          <circle cx="216" cy="216" r="170" stroke="#ecad6f" strokeOpacity=".22" />
          <circle cx="216" cy="216" r="154" stroke="#ecad6f" strokeOpacity=".42" strokeDasharray="1 8" />
          <circle cx="216" cy="216" r="137" stroke="#ecad6f" strokeOpacity=".12" />
          <path d="M216 24v384M24 216h384M80 80l272 272M80 352 352 80" stroke="#ecad6f" strokeOpacity=".18" />
          <path d="M216 76c13 85 51 126 140 140-89 14-127 55-140 140-13-85-51-126-140-140 89-14 127-55 140-140Z" stroke="url(#festas-ouro)" strokeWidth="1.5" />
          <path d="M216 112c8 62 42 96 104 104-62 8-96 42-104 104-8-62-42-96-104-104 62-8 96-42 104-104Z" fill="url(#festas-ouro)" />
          <path d="M216 150v132m-66-66h132" stroke="#fff4d8" strokeOpacity=".65" />
          <g fill="#fce3b1">
            <circle cx="216" cy="46" r="3" /><circle cx="386" cy="216" r="3" />
            <circle cx="216" cy="386" r="3" /><circle cx="46" cy="216" r="3" />
            <circle cx="340" cy="99" r="2" /><circle cx="92" cy="331" r="2" />
            <circle cx="101" cy="98" r="2" /><circle cx="337" cy="332" r="2" />
          </g>
        </svg>
      </div>
    </section>
  );
}
