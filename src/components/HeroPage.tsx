import Image from "next/image";
import type { ReactNode } from "react";

type HeroPageProps = {
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  variant?: "card" | "full";
  className?: string;
  imageClassName?: string;
  objectPosition?: string;
  priority?: boolean;
  /** Conteúdo ao lado do texto (só na variante "full"), ex.: o vídeo de avisos. */
  aside?: ReactNode;
};

export default function HeroPage({
  label,
  title,
  description,
  image,
  imageAlt,
  variant = "card",
  className = "",
  imageClassName = "",
  objectPosition,
  priority = true,
  aside,
}: HeroPageProps) {
  const isFull = variant === "full";
  // Altura mínima, não fixa: descrições longas (resumo da lição) não são cortadas.
  const rootClassName = [
    "relative overflow-hidden text-white",
    isFull
      ? "bg-[#111] min-h-[max(15rem,30svh)] sm:min-h-[max(17rem,34svh)] md:min-h-[max(19rem,38svh)] lg:min-h-[max(22rem,44svh)] xl:min-h-[50svh]"
      : "rounded-[1.75rem] bg-[#212121]",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const heroImageClassName = ["object-cover", imageClassName]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={rootClassName}>
      <div className={`absolute inset-0 ${isFull ? "" : "opacity-30"}`.trim()}>
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority={priority}
          fetchPriority={priority ? "high" : undefined}
          decoding={isFull ? "sync" : "async"}
          quality={isFull ? 68 : 72}
          sizes={
            isFull
              ? "100vw"
              : "(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
          }
          className={heroImageClassName}
          style={objectPosition ? { objectPosition } : undefined}
        />
      </div>
      <div
        className={`absolute inset-0 ${
          isFull
            ? "bg-linear-to-b from-black/66 via-black/42 to-black/76"
            : "bg-linear-to-b from-black/78 via-black/55 to-black/82"
        }`.trim()}
      />

      {isFull ? (
        <div
          className={`relative z-10 ui-page-container py-8 sm:py-10 md:py-12 lg:py-16 ${
            aside ? "grid items-center gap-8 lg:grid-cols-2 lg:gap-12" : ""
          }`.trim()}
        >
          <div className="max-w-2xl lg:max-w-3xl">
            <p className="mb-3 text-xs font-semibold tracking-[0.24em] text-text-accent-on-dark uppercase sm:text-sm">
              {label}
            </p>
            <h1 className="mb-4 font-acme text-xl tracking-wide leading-tight sm:text-2xl md:text-4xl lg:text-5xl xl:text-6xl">
              {title}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base md:text-lg">
              {description}
            </p>
          </div>
          {aside}
        </div>
      ) : (
        <div className="relative z-10 max-w-3xl px-5 py-6 sm:px-7 sm:py-8 md:px-8 md:py-10 lg:px-12 lg:py-14">
          <p className="mb-3 text-xs font-semibold tracking-[0.24em] text-text-accent-on-dark uppercase sm:text-sm">
            {label}
          </p>
          <h1 className="mb-4 font-acme text-lg tracking-wide leading-tight sm:text-xl md:text-3xl lg:text-4xl xl:text-5xl">
            {title}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-white/80 md:text-base">
            {description}
          </p>
        </div>
      )}
    </div>
  );
}
