import Link from "next/link";
import Image from "next/image";
import {
  CHURCH_FIELD_NAME,
  CHURCH_OFFICIAL_NAME,
  OFFICIAL_SOCIAL_LINKS,
  SEDE_ADDRESS_LINES,
  SEDE_CONTACT,
  SEDE_HORARIOS_RESUMIDOS,
  SEDE_MAPS_URL,
} from "@/data/site";

const linksPrimeirosPassos = [
  { label: "Programação", href: "/programacao" },
  { label: "Eventos", href: "/eventos" },
  { label: "Mensagens", href: "/mensagens" },
  { label: "Galeria", href: "/galeria" },
  { label: "Pedido de oração", href: "/oracao" },
  { label: "Contato", href: "/contato" },
  { label: "Dízimos e ofertas", href: "/oferta" },
];

const linksIgreja = [
  { label: "Sobre a Igreja", href: "/sobre" },
  { label: "Nossa História", href: "/historia" },
  { label: "Nossos Pastores", href: "/pastores" },
  { label: "Congregações", href: "/congregacoes" },
  { label: "Ministérios", href: "/ministerios" },
];

const descricaoInstitucional =
  "Uma igreja comprometida com a Palavra de Deus, a oração e a transformação de vidas.";

const versiculoFooter = {
  texto: "Eu e a minha casa serviremos ao Senhor.",
  referencia: "Josué 24:15",
};

const redes = [
  {
    nome: "TikTok",
    href: OFFICIAL_SOCIAL_LINKS.tiktok,
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M14.5 3c.27 1.58 1.26 3 2.66 3.92A6.6 6.6 0 0 0 21 8v2.72a9.48 9.48 0 0 1-4.5-1.1v5.7a6.12 6.12 0 1 1-6.12-6.12c.32 0 .64.03.95.08v2.8a3.44 3.44 0 1 0 2.17 3.24V3h1z" />
      </svg>
    ),
  },
  {
    nome: "Instagram",
    href: OFFICIAL_SOCIAL_LINKS.instagram,
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    nome: "YouTube",
    href: OFFICIAL_SOCIAL_LINKS.youtube,
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    nome: "Facebook Sede",
    href: OFFICIAL_SOCIAL_LINKS.facebook,
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
];

function FooterSectionTitle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h4
      className={`font-acme text-sm tracking-[0.22em] text-white uppercase ${className}`.trim()}
    >
      {children}
    </h4>
  );
}

function FooterLinkList({
  links,
  className = "",
}: {
  links: { label: string; href: string }[];
  className?: string;
}) {
  return (
    <ul className={`text-sm ${className}`.trim()}>
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="transition-colors hover:text-brand-orange"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function FooterDisclosure({
  title,
  links,
  className = "",
}: {
  title: string;
  links: { label: string; href: string }[];
  className?: string;
}) {
  // No desktop a lista fica sempre aberta. Não dá para "abrir" um <details>
  // fechado só com CSS: nos navegadores atuais o conteúdo fechado fica em
  // ::details-content com content-visibility: hidden, e forçar display nos
  // filhos deixava as colunas vazias. Por isso são dois elementos.
  return (
    <>
      <details
        className={`group rounded-2xl border border-white/12 bg-white/[0.035] px-4 py-3 text-left [&_summary::-webkit-details-marker]:hidden xl:hidden ${className}`.trim()}
      >
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-lg text-white outline-none transition-colors hover:text-brand-orange focus-visible:text-brand-orange">
          <FooterSectionTitle>{title}</FooterSectionTitle>
          <span className="text-[10px] text-white/45 transition-transform group-open:rotate-180">
            ▾
          </span>
        </summary>
        <FooterLinkList links={links} className="mt-4 space-y-2.5" />
      </details>
      <div className={`hidden text-left xl:block ${className}`.trim()}>
        <FooterSectionTitle>{title}</FooterSectionTitle>
        <FooterLinkList links={links} className="mt-4 space-y-3" />
      </div>
    </>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#111111] text-white/65">
      <div className="ui-page-container ui-page-container--footer grid gap-6 py-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)_minmax(0,0.95fr)] md:items-start md:gap-x-8 md:gap-y-10 md:py-14 xl:grid-cols-[1.2fr_0.8fr_0.8fr_0.95fr_1fr] xl:gap-x-10 xl:gap-y-8">
        <div className="flex flex-col items-center space-y-4 text-center md:max-w-none md:items-start md:text-left md:space-y-6 xl:col-span-1 xl:max-w-sm">
          <div className="flex flex-col items-center gap-3 md:flex-row md:items-start md:gap-4">
            <Image
              src="/logo-transparent.png"
              alt="Logo AD Madureira Atibaia"
              width={76}
              height={73}
              // Largura fixa: com w-auto a caixa fica 0x0 até a imagem carregar,
              // e o lazy loading nunca dispara (o logo não aparecia).
              className="h-auto w-[76px] drop-shadow-[0_10px_24px_rgba(0,0,0,0.24)]"
            />
            <div className="space-y-1">
              <p className="text-base font-semibold leading-snug text-white">
                {CHURCH_OFFICIAL_NAME}
              </p>
              <p className="font-acme text-sm tracking-[0.22em] text-text-accent-on-dark uppercase">
                {CHURCH_FIELD_NAME}
              </p>
            </div>
          </div>

          <p className="max-w-xs text-xs leading-relaxed text-white/58">
            {descricaoInstitucional}
          </p>

          <blockquote className="max-w-sm border-l border-[#ffa726]/40 pl-4 text-left text-sm leading-relaxed text-white/82">
            <p>&quot;{versiculoFooter.texto}&quot;</p>
            <footer className="mt-2 text-[11px] tracking-[0.16em] uppercase text-white/45">
              {versiculoFooter.referencia}
            </footer>
          </blockquote>

          <div className="flex flex-wrap justify-center gap-3 pt-0.5 md:justify-start">
            {redes.map((rede) => (
              <a
                key={rede.nome}
                href={rede.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={rede.nome}
                title={rede.nome}
                className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/75 transition-colors hover:border-[#ffa726]/60 hover:bg-[#ffa726] hover:text-[#111]"
              >
                {rede.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-4 text-center md:text-left xl:contents">
          <FooterDisclosure
            title="Primeiros passos"
            links={linksPrimeirosPassos}
            className="md:max-w-none"
          />
          <FooterDisclosure
            title="A Igreja"
            links={linksIgreja}
            className="md:max-w-none"
          />
        </div>

        <div className="space-y-6 text-center md:text-left">
          <div>
            <FooterSectionTitle className="mb-3 md:mb-4">
              Endereço
            </FooterSectionTitle>
            <div className="space-y-3 text-sm leading-relaxed">
              <p>
                {SEDE_ADDRESS_LINES[0]}
                <span className="xl:hidden"> · </span>
                <br className="hidden xl:block" />
                {SEDE_ADDRESS_LINES[1]}
                <br />
                {SEDE_ADDRESS_LINES[2]}
              </p>
              <a
                href={`https://wa.me/${SEDE_CONTACT.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-text-accent-on-dark transition-colors hover:text-[#ffd54f]"
              >
                {SEDE_CONTACT.whatsappDisplay}
              </a>
              <div className="space-y-2 pt-1">
                <a
                  href={SEDE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-white/70 transition-colors hover:text-white"
                >
                  Ver no Google Maps
                </a>
                <Link
                  href="/contato"
                  className="block text-white/70 transition-colors hover:text-white"
                >
                  Como chegar
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden xl:block xl:text-left">
          <FooterSectionTitle className="mb-4">
            Horários habituais
          </FooterSectionTitle>
          <Link href="/programacao" className="mb-3 block text-sm underline text-white/80 hover:text-white">Confira a programação desta semana</Link>
          <ul className="space-y-4 text-sm leading-relaxed">
            {SEDE_HORARIOS_RESUMIDOS.map((horario) => (
              <li key={horario}>
                {horario}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="ui-page-container ui-page-container--footer py-4 text-center text-xs text-white/60 md:py-5">
          <p>
            © {new Date().getFullYear()} Igreja Assembleia de Deus - Ministério
            Madureira | {CHURCH_FIELD_NAME}. Todos os direitos reservados.
          </p>
          <p className="mt-1.5 md:mt-2">CNPJ: 48.644.074/0001-97</p>
        </div>
      </div>
    </footer>
  );
}
